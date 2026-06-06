// // // // // // // // // src/pages/Branches.tsx
// // // // // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // // // // // // import { Button } from "@/components/ui/button";
// // // // // // // // import { Badge } from "@/components/ui/badge";
// // // // // // // // import { Input } from "@/components/ui/input";
// // // // // // // // import { Label } from "@/components/ui/label";
// // // // // // // // import { Textarea } from "@/components/ui/textarea";
// // // // // // // // import {
// // // // // // // //   Building2, Users, Car, MapPin, Plus, Eye, Trash2,
// // // // // // // //   X, Phone, Mail, Edit, CheckCircle2, XCircle, UserCheck,
// // // // // // // //   Search, Hash,
// // // // // // // // } from "lucide-react";
// // // // // // // // import {
// // // // // // // //   Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
// // // // // // // // } from "@/components/ui/dialog";
// // // // // // // // import {
// // // // // // // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // // // // // // } from "@/components/ui/select";
// // // // // // // // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // // // // // // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // // // // // // import branchService, {
// // // // // // // //   Branch, BranchWithDetails, EmployeeDTO, VehicleDTO,
// // // // // // // // } from "@/services/branchService";
// // // // // // // // import employeeService, { Employee } from "@/services/employeeService";
// // // // // // // // import { useAuth } from "@/contexts/AuthContext";
// // // // // // // // import { useToast } from "@/hooks/use-toast";

// // // // // // // // // ─── Branch Data ──────────────────────────────────────────────────────────────
// // // // // // // // const RITCO_BRANCHES = [
// // // // // // // //   "Nyabugogo Bus Park", "Nyamirambo", "Nyanza–Kicukiro",
// // // // // // // //   "Musanze", "Gicumbi", "Base", "Mukamira",
// // // // // // // //   "Rubavu", "Karongi", "Ngororero", "Rusizi", "Nyamasheke",
// // // // // // // //   "Muhanga", "Ruhango", "Nyanza", "Huye", "Nyamagabe", "Kamembe",
// // // // // // // //   "Rwamagana", "Kayonza", "Kagitumba", "Nyagatare", "Rusumo",
// // // // // // // // ];

// // // // // // // // const PROVINCE_LOCATIONS: Record<string, string> = {
// // // // // // // //   "Nyabugogo Bus Park": "Kigali City",
// // // // // // // //   "Nyamirambo":        "Kigali City",
// // // // // // // //   "Nyanza–Kicukiro":   "Kigali City",
// // // // // // // //   "Musanze":           "Northern Province",
// // // // // // // //   "Gicumbi":           "Northern Province",
// // // // // // // //   "Base":              "Northern Province",
// // // // // // // //   "Mukamira":          "Northern Province",
// // // // // // // //   "Rubavu":            "Western Province",
// // // // // // // //   "Karongi":           "Western Province",
// // // // // // // //   "Ngororero":         "Western Province",
// // // // // // // //   "Rusizi":            "Western Province",
// // // // // // // //   "Nyamasheke":        "Western Province",
// // // // // // // //   "Muhanga":           "Southern Province",
// // // // // // // //   "Ruhango":           "Southern Province",
// // // // // // // //   "Nyanza":            "Southern Province",
// // // // // // // //   "Huye":              "Southern Province",
// // // // // // // //   "Nyamagabe":         "Southern Province",
// // // // // // // //   "Kamembe":           "Southern Province",
// // // // // // // //   "Rwamagana":         "Eastern Province",
// // // // // // // //   "Kayonza":           "Eastern Province",
// // // // // // // //   "Kagitumba":         "Eastern Province",
// // // // // // // //   "Nyagatare":         "Eastern Province",
// // // // // // // //   "Rusumo":            "Eastern Province",
// // // // // // // // };

// // // // // // // // const PROVINCE_ORDER = [
// // // // // // // //   "Kigali City",
// // // // // // // //   "Northern Province",
// // // // // // // //   "Western Province",
// // // // // // // //   "Southern Province",
// // // // // // // //   "Eastern Province",
// // // // // // // // ];

// // // // // // // // const BRANCHES_BY_PROVINCE: Record<string, string[]> = RITCO_BRANCHES.reduce<Record<string, string[]>>(
// // // // // // // //   (acc, name) => {
// // // // // // // //     const province = PROVINCE_LOCATIONS[name] || "Other";
// // // // // // // //     if (!acc[province]) acc[province] = [];
// // // // // // // //     acc[province].push(name);
// // // // // // // //     return acc;
// // // // // // // //   },
// // // // // // // //   {}
// // // // // // // // );

// // // // // // // // const PROVINCE_ICONS: Record<string, string> = {
// // // // // // // //   "Kigali City":       "🏙️",
// // // // // // // //   "Northern Province": "🌄",
// // // // // // // //   "Western Province":  "🌊",
// // // // // // // //   "Southern Province": "🌾",
// // // // // // // //   "Eastern Province":  "🌅",
// // // // // // // // };

// // // // // // // // // ─── Branch Codes ─────────────────────────────────────────────────────────────
// // // // // // // // const BRANCH_CODES: Record<string, string> = {
// // // // // // // //   "Nyabugogo Bus Park": "KGL-001",
// // // // // // // //   "Nyamirambo":         "KGL-002",
// // // // // // // //   "Nyanza–Kicukiro":    "KGL-003",
// // // // // // // //   "Musanze":            "NOR-001",
// // // // // // // //   "Gicumbi":            "NOR-002",
// // // // // // // //   "Base":               "NOR-003",
// // // // // // // //   "Mukamira":           "NOR-004",
// // // // // // // //   "Rubavu":             "WST-001",
// // // // // // // //   "Karongi":            "WST-002",
// // // // // // // //   "Ngororero":          "WST-003",
// // // // // // // //   "Rusizi":             "WST-004",
// // // // // // // //   "Nyamasheke":         "WST-005",
// // // // // // // //   "Muhanga":            "STH-001",
// // // // // // // //   "Ruhango":            "STH-002",
// // // // // // // //   "Nyanza":             "STH-003",
// // // // // // // //   "Huye":               "STH-004",
// // // // // // // //   "Nyamagabe":          "STH-005",
// // // // // // // //   "Kamembe":            "STH-006",
// // // // // // // //   "Rwamagana":          "EST-001",
// // // // // // // //   "Kayonza":            "EST-002",
// // // // // // // //   "Kagitumba":          "EST-003",
// // // // // // // //   "Nyagatare":          "EST-004",
// // // // // // // //   "Rusumo":             "EST-005",
// // // // // // // // };

// // // // // // // // // Helper to resolve a branch code from the branch object or fallback map
// // // // // // // // const resolveBranchCode = (branch: Branch): string =>
// // // // // // // //   branch.branchCode ?? BRANCH_CODES[branch.branchName ?? ""] ?? "—";

// // // // // // // // // ─── Default Form ─────────────────────────────────────────────────────────────
// // // // // // // // const emptyForm = {
// // // // // // // //   branchName: "", location: "", manager: "", managerId: "",
// // // // // // // //   phone: "", email: "", status: "Active", reportsOrNotes: "",
// // // // // // // // };

// // // // // // // // // ─── Status Badge ─────────────────────────────────────────────────────────────
// // // // // // // // const StatusBadge = ({ status = "Active" }: { status?: string }) => (
// // // // // // // //   <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
// // // // // // // //     status === "Active"
// // // // // // // //       ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
// // // // // // // //       : "bg-slate-100 text-slate-600"
// // // // // // // //   }`}>
// // // // // // // //     {status === "Active" ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
// // // // // // // //     {status}
// // // // // // // //   </span>
// // // // // // // // );

// // // // // // // // // ─── Branch Code Badge ────────────────────────────────────────────────────────
// // // // // // // // const BranchCodeBadge = ({ code }: { code: string }) => (
// // // // // // // //   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 text-xs font-mono font-semibold tracking-wide">
// // // // // // // //     <Hash className="w-2.5 h-2.5" />
// // // // // // // //     {code}
// // // // // // // //   </span>
// // // // // // // // );

// // // // // // // // // ─── Employee Avatar ──────────────────────────────────────────────────────────
// // // // // // // // const EmployeeAvatar = ({
// // // // // // // //   profilePicture, firstName, lastName,
// // // // // // // //   className = "w-8 h-8",
// // // // // // // // }: {
// // // // // // // //   profilePicture?: string | null;
// // // // // // // //   firstName?: string;
// // // // // // // //   lastName?: string;
// // // // // // // //   className?: string;
// // // // // // // // }) => {
// // // // // // // //   const src = profilePicture
// // // // // // // //     ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
// // // // // // // //     : null;
// // // // // // // //   return (
// // // // // // // //     <Avatar className={className}>
// // // // // // // //       {src && <AvatarImage src={src} className="object-cover" />}
// // // // // // // //       <AvatarFallback className="bg-gradient-to-br from-blue-500 to-violet-500 text-white text-xs font-semibold">
// // // // // // // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // // // // // // //       </AvatarFallback>
// // // // // // // //     </Avatar>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // // ─── Manager Picker Dialog ────────────────────────────────────────────────────
// // // // // // // // interface ManagerPickerProps {
// // // // // // // //   employees: Employee[];
// // // // // // // //   selectedId: string;
// // // // // // // //   selectedName: string;
// // // // // // // //   onSelect: (id: string, name: string) => void;
// // // // // // // // }

// // // // // // // // const ManagerPicker: React.FC<ManagerPickerProps> = ({
// // // // // // // //   employees, selectedId, selectedName, onSelect,
// // // // // // // // }) => {
// // // // // // // //   const [open, setOpen] = useState(false);
// // // // // // // //   const [query, setQuery] = useState("");

// // // // // // // //   const filtered = employees.filter(emp => {
// // // // // // // //     const full = `${emp.firstName} ${emp.lastName} ${emp.jobTitle ?? ""} ${emp.department ?? ""}`.toLowerCase();
// // // // // // // //     return full.includes(query.toLowerCase());
// // // // // // // //   });

// // // // // // // //   const handlePick = (emp: Employee) => {
// // // // // // // //     onSelect(String(emp.employeeId), `${emp.firstName} ${emp.lastName}`);
// // // // // // // //     setOpen(false);
// // // // // // // //     setQuery("");
// // // // // // // //   };

// // // // // // // //   const handleClear = (e: React.MouseEvent) => {
// // // // // // // //     e.stopPropagation();
// // // // // // // //     onSelect("", "");
// // // // // // // //   };

// // // // // // // //   const selected = selectedId
// // // // // // // //     ? employees.find(e => String(e.employeeId) === selectedId)
// // // // // // // //     : null;

// // // // // // // //   return (
// // // // // // // //     <Dialog open={open} onOpenChange={setOpen}>
// // // // // // // //       <DialogTrigger asChild>
// // // // // // // //         <button
// // // // // // // //           type="button"
// // // // // // // //           className="w-full flex items-center gap-3 px-3 py-2 rounded-md border border-input bg-background text-sm hover:bg-muted/50 transition-colors text-left"
// // // // // // // //         >
// // // // // // // //           {selected ? (
// // // // // // // //             <>
// // // // // // // //               <EmployeeAvatar
// // // // // // // //                 profilePicture={selected.profilePicture}
// // // // // // // //                 firstName={selected.firstName}
// // // // // // // //                 lastName={selected.lastName}
// // // // // // // //                 className="w-7 h-7 shrink-0"
// // // // // // // //               />
// // // // // // // //               <div className="flex-1 min-w-0">
// // // // // // // //                 <p className="font-medium truncate">{selected.firstName} {selected.lastName}</p>
// // // // // // // //                 {selected.jobTitle && (
// // // // // // // //                   <p className="text-xs text-muted-foreground truncate">{selected.jobTitle}</p>
// // // // // // // //                 )}
// // // // // // // //               </div>
// // // // // // // //               <span
// // // // // // // //                 role="button"
// // // // // // // //                 tabIndex={0}
// // // // // // // //                 onClick={handleClear}
// // // // // // // //                 onKeyDown={e => e.key === "Enter" && handleClear(e as unknown as React.MouseEvent)}
// // // // // // // //                 className="ml-auto text-muted-foreground hover:text-foreground"
// // // // // // // //               >
// // // // // // // //                 <X className="w-3.5 h-3.5" />
// // // // // // // //               </span>
// // // // // // // //             </>
// // // // // // // //           ) : (
// // // // // // // //             <>
// // // // // // // //               <UserCheck className="w-4 h-4 text-muted-foreground shrink-0" />
// // // // // // // //               <span className="text-muted-foreground">
// // // // // // // //                 {selectedName || "Select from existing employees…"}
// // // // // // // //               </span>
// // // // // // // //             </>
// // // // // // // //           )}
// // // // // // // //         </button>
// // // // // // // //       </DialogTrigger>

// // // // // // // //       <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden">
// // // // // // // //         <DialogHeader className="px-4 pt-4 pb-3 border-b">
// // // // // // // //           <DialogTitle className="text-sm font-semibold">Select Branch Manager</DialogTitle>
// // // // // // // //         </DialogHeader>

// // // // // // // //         <div className="px-3 py-2 border-b">
// // // // // // // //           <div className="relative">
// // // // // // // //             <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
// // // // // // // //             <Input
// // // // // // // //               autoFocus
// // // // // // // //               placeholder="Search by name, job title…"
// // // // // // // //               value={query}
// // // // // // // //               onChange={e => setQuery(e.target.value)}
// // // // // // // //               className="pl-8 h-8 text-sm"
// // // // // // // //             />
// // // // // // // //           </div>
// // // // // // // //         </div>

// // // // // // // //         <div className="max-h-72 overflow-y-auto py-1">
// // // // // // // //           {filtered.length === 0 ? (
// // // // // // // //             <p className="text-sm text-muted-foreground text-center py-6">No employees found.</p>
// // // // // // // //           ) : (
// // // // // // // //             filtered.map(emp => {
// // // // // // // //               const isSelected = String(emp.employeeId) === selectedId;
// // // // // // // //               return (
// // // // // // // //                 <button
// // // // // // // //                   key={emp.employeeId}
// // // // // // // //                   type="button"
// // // // // // // //                   onClick={() => handlePick(emp)}
// // // // // // // //                   className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted/60 transition-colors ${
// // // // // // // //                     isSelected ? "bg-primary/5" : ""
// // // // // // // //                   }`}
// // // // // // // //                 >
// // // // // // // //                   <EmployeeAvatar
// // // // // // // //                     profilePicture={emp.profilePicture}
// // // // // // // //                     firstName={emp.firstName}
// // // // // // // //                     lastName={emp.lastName}
// // // // // // // //                     className="w-8 h-8 shrink-0"
// // // // // // // //                   />
// // // // // // // //                   <div className="flex-1 min-w-0">
// // // // // // // //                     <p className="text-sm font-medium truncate">
// // // // // // // //                       {emp.firstName} {emp.lastName}
// // // // // // // //                     </p>
// // // // // // // //                     <p className="text-xs text-muted-foreground truncate">
// // // // // // // //                       {[emp.jobTitle, emp.department, emp.branchName]
// // // // // // // //                         .filter(Boolean)
// // // // // // // //                         .join(" · ")}
// // // // // // // //                     </p>
// // // // // // // //                   </div>
// // // // // // // //                   {isSelected && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
// // // // // // // //                 </button>
// // // // // // // //               );
// // // // // // // //             })
// // // // // // // //           )}
// // // // // // // //         </div>

// // // // // // // //         <div className="px-4 py-2.5 border-t bg-muted/30">
// // // // // // // //           <p className="text-xs text-muted-foreground flex items-center gap-1.5">
// // // // // // // //             <Mail className="w-3 h-3" />
// // // // // // // //             A notification email will be sent to the selected manager.
// // // // // // // //           </p>
// // // // // // // //         </div>
// // // // // // // //       </DialogContent>
// // // // // // // //     </Dialog>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // // ─── Main Component ───────────────────────────────────────────────────────────
// // // // // // // // const Branches = () => {
// // // // // // // //   const { user } = useAuth();
// // // // // // // //   const { toast } = useToast();
// // // // // // // //   const [branches, setBranches] = useState<Branch[]>([]);
// // // // // // // //   const [employees, setEmployees] = useState<Employee[]>([]);
// // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // //   const [searchTerm, setSearchTerm] = useState("");
// // // // // // // //   const [showCreateDialog, setShowCreateDialog] = useState(false);
// // // // // // // //   const [showEditDialog, setShowEditDialog] = useState(false);
// // // // // // // //   const [showDetailsDialog, setShowDetailsDialog] = useState(false);
// // // // // // // //   const [showEmpDialog, setShowEmpDialog] = useState(false);
// // // // // // // //   const [showVehDialog, setShowVehDialog] = useState(false);
// // // // // // // //   const [selectedBranch, setSelectedBranch] = useState<BranchWithDetails | null>(null);
// // // // // // // //   const [availableEmployees, setAvailableEmployees] = useState<EmployeeDTO[]>([]);
// // // // // // // //   const [availableVehicles, setAvailableVehicles] = useState<VehicleDTO[]>([]);
// // // // // // // //   const [processing, setProcessing] = useState(false);
// // // // // // // //   const [formData, setFormData] = useState({ ...emptyForm });
// // // // // // // //   const canAdmin = user?.role === "admin";

// // // // // // // //   // ─── Data Fetching ──────────────────────────────────────────────────────────
// // // // // // // //   const fetchAll = useCallback(async () => {
// // // // // // // //     try {
// // // // // // // //       setLoading(true);
// // // // // // // //       const [branchData, empData] = await Promise.all([
// // // // // // // //         branchService.getAllBranches(),
// // // // // // // //         employeeService.getAllEmployees(),
// // // // // // // //       ]);
// // // // // // // //       setBranches(branchData);
// // // // // // // //       setEmployees(empData);
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     } finally { setLoading(false); }
// // // // // // // //   }, [toast]);

// // // // // // // //   useEffect(() => { fetchAll(); }, [fetchAll]);

// // // // // // // //   // ─── Form Helpers ───────────────────────────────────────────────────────────
// // // // // // // //   const handleBranchNameChange = (branchName: string) => {
// // // // // // // //     setFormData(f => ({ 
// // // // // // // //       ...f, 
// // // // // // // //       branchName, 
// // // // // // // //       location: PROVINCE_LOCATIONS[branchName] || "",
// // // // // // // //       // Auto-assign branch code
// // // // // // // //       branchCode: BRANCH_CODES[branchName] || ""
// // // // // // // //     }));
// // // // // // // //   };

// // // // // // // //   const handleManagerSelect = (managerId: string, managerName: string) => {
// // // // // // // //     const emp = employees.find(e => String(e.employeeId) === managerId);
// // // // // // // //     setFormData(f => ({ ...f, managerId, manager: managerName }));
// // // // // // // //     if (emp) {
// // // // // // // //       console.log(`Manager assignment: ${emp.firstName} ${emp.lastName} (${emp.email}) to branch`);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   // ─── CRUD Handlers ──────────────────────────────────────────────────────────
// // // // // // // //   const handleCreate = async (e: React.FormEvent) => {
// // // // // // // //     e.preventDefault();
// // // // // // // //     if (!formData.branchName) {
// // // // // // // //       toast({ title: "Required", description: "Select a branch name", variant: "destructive" }); 
// // // // // // // //       return;
// // // // // // // //     }
// // // // // // // //     try {
// // // // // // // //       setProcessing(true);
// // // // // // // //       await branchService.createBranch({
// // // // // // // //         branchName: formData.branchName,
// // // // // // // //         branchCode: BRANCH_CODES[formData.branchName],
// // // // // // // //         location: formData.location,
// // // // // // // //         manager: formData.manager,
// // // // // // // //         phone: formData.phone,
// // // // // // // //         email: formData.email,
// // // // // // // //         status: formData.status,
// // // // // // // //         reportsOrNotes: formData.reportsOrNotes,
// // // // // // // //       });
// // // // // // // //       toast({ title: "Branch created", description: `${formData.branchName} added successfully.` });
// // // // // // // //       setFormData({ ...emptyForm });
// // // // // // // //       setShowCreateDialog(false);
// // // // // // // //       await fetchAll();
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     } finally { setProcessing(false); }
// // // // // // // //   };

// // // // // // // //   const openEdit = (branch: Branch) => {
// // // // // // // //     setFormData({
// // // // // // // //       branchName: branch.branchName || "", 
// // // // // // // //       location: branch.location || "",
// // // // // // // //       manager: branch.manager || "", 
// // // // // // // //       managerId: "",
// // // // // // // //       phone: branch.phone || "", 
// // // // // // // //       email: branch.email || "",
// // // // // // // //       status: branch.status || "Active",
// // // // // // // //       reportsOrNotes: (branch as { reportsOrNotes?: string }).reportsOrNotes || "",
// // // // // // // //     });
// // // // // // // //     setSelectedBranch(branch as BranchWithDetails);
// // // // // // // //     setShowEditDialog(true);
// // // // // // // //   };

// // // // // // // //   const handleEdit = async (e: React.FormEvent) => {
// // // // // // // //     e.preventDefault();
// // // // // // // //     if (!selectedBranch?.branchId) return;
// // // // // // // //     try {
// // // // // // // //       setProcessing(true);
// // // // // // // //       await branchService.updateBranch(selectedBranch.branchId, {
// // // // // // // //         branchName: formData.branchName,
// // // // // // // //         branchCode: BRANCH_CODES[formData.branchName] ?? selectedBranch.branchCode,
// // // // // // // //         location: formData.location,
// // // // // // // //         manager: formData.manager,
// // // // // // // //         phone: formData.phone,
// // // // // // // //         email: formData.email,
// // // // // // // //         status: formData.status,
// // // // // // // //         reportsOrNotes: formData.reportsOrNotes,
// // // // // // // //       });
// // // // // // // //       toast({ title: "Branch updated" });
// // // // // // // //       setShowEditDialog(false);
// // // // // // // //       await fetchAll();
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     } finally { setProcessing(false); }
// // // // // // // //   };

// // // // // // // //   const handleDelete = async (branchId: number | undefined, name: string) => {
// // // // // // // //     if (!branchId || !window.confirm(`Delete "${name}"? This action cannot be undone.`)) return;
// // // // // // // //     try {
// // // // // // // //       setProcessing(true);
// // // // // // // //       await branchService.deleteBranch(branchId);
// // // // // // // //       toast({ title: "Deleted", description: `${name} removed successfully.` });
// // // // // // // //       await fetchAll();
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     } finally { setProcessing(false); }
// // // // // // // //   };

// // // // // // // //   const handleViewDetails = async (branch: Branch) => {
// // // // // // // //     if (!branch.branchId) return;
// // // // // // // //     try {
// // // // // // // //       const details = await branchService.getBranchDetails(branch.branchId);
// // // // // // // //       setSelectedBranch(details);
// // // // // // // //       setShowDetailsDialog(true);
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const openManageEmployees = async (branch: Branch) => {
// // // // // // // //     if (!branch.branchId) return;
// // // // // // // //     try {
// // // // // // // //       const [empList, details] = await Promise.all([
// // // // // // // //         branchService.getAvailableEmployees(),
// // // // // // // //         branchService.getBranchDetails(branch.branchId),
// // // // // // // //       ]);
// // // // // // // //       setAvailableEmployees(empList);
// // // // // // // //       setSelectedBranch(details);
// // // // // // // //       setShowEmpDialog(true);
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const openManageVehicles = async (branch: Branch) => {
// // // // // // // //     if (!branch.branchId) return;
// // // // // // // //     try {
// // // // // // // //       const [vehList, details] = await Promise.all([
// // // // // // // //         branchService.getAvailableVehicles(),
// // // // // // // //         branchService.getBranchDetails(branch.branchId),
// // // // // // // //       ]);
// // // // // // // //       setAvailableVehicles(vehList);
// // // // // // // //       setSelectedBranch(details);
// // // // // // // //       setShowVehDialog(true);
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const handleAssignEmployee = async (employeeId: number | undefined) => {
// // // // // // // //     if (!selectedBranch?.branchId || !employeeId) return;
// // // // // // // //     try {
// // // // // // // //       setProcessing(true);
// // // // // // // //       await branchService.assignEmployeeToBranch(selectedBranch.branchId, employeeId);
// // // // // // // //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// // // // // // // //       setSelectedBranch(updated);
// // // // // // // //       setAvailableEmployees(prev => prev.filter(e => e.employeeId !== employeeId));
// // // // // // // //       await fetchAll();
// // // // // // // //       toast({ title: "Success", description: "Employee assigned successfully" });
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     } finally { setProcessing(false); }
// // // // // // // //   };

// // // // // // // //   const handleUnassignEmployee = async (employeeId: number | undefined) => {
// // // // // // // //     if (!selectedBranch?.branchId || !employeeId) return;
// // // // // // // //     try {
// // // // // // // //       setProcessing(true);
// // // // // // // //       await branchService.unassignEmployeeFromBranch(selectedBranch.branchId, employeeId);
// // // // // // // //       const [updated, empList] = await Promise.all([
// // // // // // // //         branchService.getBranchDetails(selectedBranch.branchId),
// // // // // // // //         branchService.getAvailableEmployees(),
// // // // // // // //       ]);
// // // // // // // //       setSelectedBranch(updated);
// // // // // // // //       setAvailableEmployees(empList);
// // // // // // // //       await fetchAll();
// // // // // // // //       toast({ title: "Success", description: "Employee removed from branch" });
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     } finally { setProcessing(false); }
// // // // // // // //   };

// // // // // // // //   const handleAssignVehicle = async (vehicleId: number | undefined) => {
// // // // // // // //     if (!selectedBranch?.branchId || !vehicleId) return;
// // // // // // // //     try {
// // // // // // // //       setProcessing(true);
// // // // // // // //       await branchService.assignVehicleToBranch(selectedBranch.branchId, vehicleId);
// // // // // // // //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// // // // // // // //       setSelectedBranch(updated);
// // // // // // // //       setAvailableVehicles(prev => prev.filter(v => v.vehicleId !== vehicleId));
// // // // // // // //       await fetchAll();
// // // // // // // //       toast({ title: "Success", description: "Vehicle assigned successfully" });
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     } finally { setProcessing(false); }
// // // // // // // //   };

// // // // // // // //   const handleUnassignVehicle = async (vehicleId: number | undefined) => {
// // // // // // // //     if (!selectedBranch?.branchId || !vehicleId) return;
// // // // // // // //     try {
// // // // // // // //       setProcessing(true);
// // // // // // // //       await branchService.unassignVehicleFromBranch(selectedBranch.branchId, vehicleId);
// // // // // // // //       const [updated, vehList] = await Promise.all([
// // // // // // // //         branchService.getBranchDetails(selectedBranch.branchId),
// // // // // // // //         branchService.getAvailableVehicles(),
// // // // // // // //       ]);
// // // // // // // //       setSelectedBranch(updated);
// // // // // // // //       setAvailableVehicles(vehList);
// // // // // // // //       await fetchAll();
// // // // // // // //       toast({ title: "Success", description: "Vehicle removed from branch" });
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     } finally { setProcessing(false); }
// // // // // // // //   };

// // // // // // // //   // ─── Derived Stats ──────────────────────────────────────────────────────────
// // // // // // // //   const totalEmployees = branches.reduce((a, b) => a + (b.totalEmployees || 0), 0);
// // // // // // // //   const totalVehicles  = branches.reduce((a, b) => a + (b.totalVehicles  || 0), 0);
// // // // // // // //   const activeBranches = branches.filter(b => (b.status || "Active") === "Active").length;

// // // // // // // //   const filtered = branches.filter(b =>
// // // // // // // //     b.branchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // //     b.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // //     b.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // //     (b.branchCode || "").toLowerCase().includes(searchTerm.toLowerCase())
// // // // // // // //   );

// // // // // // // //   // ─── Branch Name Select (grouped by province) ───────────────────────────────
// // // // // // // //   const BranchNameSelect = ({ isEdit = false }: { isEdit?: boolean }) => (
// // // // // // // //     isEdit ? (
// // // // // // // //       <Input
// // // // // // // //         value={formData.branchName}
// // // // // // // //         onChange={e => setFormData(f => ({ ...f, branchName: e.target.value }))}
// // // // // // // //       />
// // // // // // // //     ) : (
// // // // // // // //       <Select value={formData.branchName} onValueChange={handleBranchNameChange}>
// // // // // // // //         <SelectTrigger><SelectValue placeholder="Choose a branch…" /></SelectTrigger>
// // // // // // // //         <SelectContent className="max-h-72">
// // // // // // // //           {PROVINCE_ORDER.map(province => {
// // // // // // // //             const list = BRANCHES_BY_PROVINCE[province];
// // // // // // // //             if (!list?.length) return null;
// // // // // // // //             return (
// // // // // // // //               <React.Fragment key={province}>
// // // // // // // //                 <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/60 flex items-center gap-1.5 sticky top-0 z-10">
// // // // // // // //                   <span>{PROVINCE_ICONS[province]}</span>
// // // // // // // //                   <span>{province}</span>
// // // // // // // //                 </div>
// // // // // // // //                 {list.map(name => (
// // // // // // // //                   <SelectItem key={name} value={name} className="pl-6">
// // // // // // // //                     <span className="flex items-center gap-2">
// // // // // // // //                       {name}
// // // // // // // //                       <span className="text-xs font-mono text-muted-foreground">{BRANCH_CODES[name]}</span>
// // // // // // // //                     </span>
// // // // // // // //                   </SelectItem>
// // // // // // // //                 ))}
// // // // // // // //               </React.Fragment>
// // // // // // // //             );
// // // // // // // //           })}
// // // // // // // //         </SelectContent>
// // // // // // // //       </Select>
// // // // // // // //     )
// // // // // // // //   );

// // // // // // // //   // ─── Shared Form Fields ─────────────────────────────────────────────────────
// // // // // // // //   const BranchFormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
// // // // // // // //     <div className="space-y-4">
// // // // // // // //       {/* Branch Name */}
// // // // // // // //       <div className="space-y-1.5">
// // // // // // // //         <Label>{isEdit ? "Branch Name" : "Select RITCO Branch *"}</Label>
// // // // // // // //         <BranchNameSelect isEdit={isEdit} />
// // // // // // // //       </div>

// // // // // // // //       {/* Branch Code (read-only, auto-resolved) */}
// // // // // // // //       {formData.branchName && (
// // // // // // // //         <div className="space-y-1.5">
// // // // // // // //           <Label>Branch Code</Label>
// // // // // // // //           <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-input bg-muted/40">
// // // // // // // //             <Hash className="w-4 h-4 text-violet-500 shrink-0" />
// // // // // // // //             <span className="font-mono text-sm font-semibold text-violet-700 dark:text-violet-300">
// // // // // // // //               {BRANCH_CODES[formData.branchName] ?? "—"}
// // // // // // // //             </span>
// // // // // // // //             <span className="text-xs text-muted-foreground ml-1">(auto-assigned)</span>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       )}

// // // // // // // //       {/* Province / Location */}
// // // // // // // //       <div className="space-y-1.5">
// // // // // // // //         <Label>Province / Location {!isEdit && "(auto-filled)"}</Label>
// // // // // // // //         <Input
// // // // // // // //           value={formData.location}
// // // // // // // //           readOnly={!isEdit}
// // // // // // // //           onChange={e => setFormData(f => ({ ...f, location: e.target.value }))}
// // // // // // // //           className={!isEdit ? "bg-muted text-muted-foreground" : ""}
// // // // // // // //           placeholder="Province"
// // // // // // // //         />
// // // // // // // //       </div>

// // // // // // // //       {/* Branch Manager */}
// // // // // // // //       <div className="space-y-1.5">
// // // // // // // //         <Label className="flex items-center gap-1.5">
// // // // // // // //           <UserCheck className="w-4 h-4 text-primary" />
// // // // // // // //           Branch Manager
// // // // // // // //         </Label>
// // // // // // // //         <ManagerPicker
// // // // // // // //           employees={employees}
// // // // // // // //           selectedId={formData.managerId}
// // // // // // // //           selectedName={formData.manager}
// // // // // // // //           onSelect={handleManagerSelect}
// // // // // // // //         />
// // // // // // // //         <p className="text-xs text-muted-foreground">
// // // // // // // //           Choose from registered employees. A notification email will be sent on save.
// // // // // // // //         </p>
// // // // // // // //       </div>

// // // // // // // //       {/* Phone & Email */}
// // // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // // //         <div className="space-y-1.5">
// // // // // // // //           <Label>Phone</Label>
// // // // // // // //           <Input
// // // // // // // //             placeholder="+250…"
// // // // // // // //             value={formData.phone}
// // // // // // // //             onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))}
// // // // // // // //           />
// // // // // // // //         </div>
// // // // // // // //         <div className="space-y-1.5">
// // // // // // // //           <Label>Email</Label>
// // // // // // // //           <Input
// // // // // // // //             type="email"
// // // // // // // //             placeholder="branch@ritco.rw"
// // // // // // // //             value={formData.email}
// // // // // // // //             onChange={e => setFormData(f => ({ ...f, email: e.target.value }))}
// // // // // // // //           />
// // // // // // // //         </div>
// // // // // // // //       </div>

// // // // // // // //       {/* Status */}
// // // // // // // //       <div className="space-y-1.5">
// // // // // // // //         <Label>Status</Label>
// // // // // // // //         <Select value={formData.status} onValueChange={val => setFormData(f => ({ ...f, status: val }))}>
// // // // // // // //           <SelectTrigger><SelectValue /></SelectTrigger>
// // // // // // // //           <SelectContent>
// // // // // // // //             <SelectItem value="Active">Active</SelectItem>
// // // // // // // //             <SelectItem value="Inactive">Inactive</SelectItem>
// // // // // // // //           </SelectContent>
// // // // // // // //         </Select>
// // // // // // // //       </div>

// // // // // // // //       {/* Notes */}
// // // // // // // //       <div className="space-y-1.5">
// // // // // // // //         <Label>Notes / Reports</Label>
// // // // // // // //         <Textarea
// // // // // // // //           placeholder="Any additional notes…"
// // // // // // // //           rows={2}
// // // // // // // //           value={formData.reportsOrNotes}
// // // // // // // //           onChange={e => setFormData(f => ({ ...f, reportsOrNotes: e.target.value }))}
// // // // // // // //         />
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );

// // // // // // // //   // ─── Loading State ──────────────────────────────────────────────────────────
// // // // // // // //   if (loading) {
// // // // // // // //     return (
// // // // // // // //       <div className="flex items-center justify-center h-96">
// // // // // // // //         <div className="text-center space-y-3">
// // // // // // // //           <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
// // // // // // // //           <p className="text-muted-foreground text-sm">Loading branches…</p>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     );
// // // // // // // //   }

// // // // // // // //   // ─── Render ─────────────────────────────────────────────────────────────────
// // // // // // // //   return (
// // // // // // // //     <div className="space-y-6 p-1 animate-fade-in">

// // // // // // // //       {/* Header */}
// // // // // // // //       <div className="flex items-center justify-between">
// // // // // // // //         <div>
// // // // // // // //           <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
// // // // // // // //             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
// // // // // // // //               <Building2 className="w-4 h-4 text-white" />
// // // // // // // //             </div>
// // // // // // // //             Branches
// // // // // // // //           </h1>
// // // // // // // //           <p className="text-muted-foreground mt-1 text-sm">Manage RITCO branches across Rwanda</p>
// // // // // // // //         </div>

// // // // // // // //         {canAdmin && (
// // // // // // // //           <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
// // // // // // // //             <DialogTrigger asChild>
// // // // // // // //               <Button className="shadow-lg shadow-violet-500/20">
// // // // // // // //                 <Plus className="w-4 h-4 mr-2" />Add Branch
// // // // // // // //               </Button>
// // // // // // // //             </DialogTrigger>
// // // // // // // //             <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // // // // // // //               <DialogHeader><DialogTitle>Create New Branch</DialogTitle></DialogHeader>
// // // // // // // //               <form onSubmit={handleCreate} className="space-y-4 pt-2">
// // // // // // // //                 <BranchFormFields />
// // // // // // // //                 <Button type="submit" disabled={processing || !formData.branchName} className="w-full">
// // // // // // // //                   {processing ? "Creating…" : "Create Branch"}
// // // // // // // //                 </Button>
// // // // // // // //               </form>
// // // // // // // //             </DialogContent>
// // // // // // // //           </Dialog>
// // // // // // // //         )}
// // // // // // // //       </div>

// // // // // // // //       {/* Stats */}
// // // // // // // //       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
// // // // // // // //         {[
// // // // // // // //           { title: "Total Branches",  value: branches.length, icon: <Building2 className="w-5 h-5" />,    color: "from-violet-500 to-purple-600" },
// // // // // // // //           { title: "Active Branches", value: activeBranches,  icon: <CheckCircle2 className="w-5 h-5" />, color: "from-emerald-500 to-teal-500" },
// // // // // // // //           { title: "Total Employees", value: totalEmployees,  icon: <Users className="w-5 h-5" />,        color: "from-blue-500 to-blue-600" },
// // // // // // // //           { title: "Total Vehicles",  value: totalVehicles,   icon: <Car className="w-5 h-5" />,          color: "from-amber-500 to-orange-500" },
// // // // // // // //         ].map(s => (
// // // // // // // //           <div key={s.title} className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm">
// // // // // // // //             <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.color} opacity-10 rounded-bl-[50px]`} />
// // // // // // // //             <div className="flex items-center gap-3">
// // // // // // // //               <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white`}>{s.icon}</div>
// // // // // // // //               <div>
// // // // // // // //                 <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</p>
// // // // // // // //                 <p className="text-2xl font-black">{s.value}</p>
// // // // // // // //               </div>
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //         ))}
// // // // // // // //       </div>

// // // // // // // //       {/* Search */}
// // // // // // // //       <div className="flex gap-2">
// // // // // // // //         <Input
// // // // // // // //           placeholder="Search by name, location, manager, or branch code…"
// // // // // // // //           value={searchTerm}
// // // // // // // //           onChange={e => setSearchTerm(e.target.value)}
// // // // // // // //           className="flex-1"
// // // // // // // //         />
// // // // // // // //         {searchTerm && (
// // // // // // // //           <Button variant="outline" onClick={() => setSearchTerm("")} className="px-3">
// // // // // // // //             <X className="w-4 h-4" />
// // // // // // // //           </Button>
// // // // // // // //         )}
// // // // // // // //       </div>

// // // // // // // //       {/* Branch Cards */}
// // // // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // // // // //         {filtered.length > 0 ? filtered.map(branch => (
// // // // // // // //           <Card key={branch.branchId} className="border-border/40 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 bg-white dark:bg-slate-900">
// // // // // // // //             <CardHeader className="pb-3">
// // // // // // // //               <div className="flex items-start justify-between">
// // // // // // // //                 <div className="space-y-1">
// // // // // // // //                   {/* Branch name + code badge on same row */}
// // // // // // // //                   <div className="flex items-center gap-2 flex-wrap">
// // // // // // // //                     <CardTitle className="text-lg font-black">{branch.branchName}</CardTitle>
// // // // // // // //                     <BranchCodeBadge code={branch.branchCode || resolveBranchCode(branch)} />
// // // // // // // //                   </div>
// // // // // // // //                   <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
// // // // // // // //                     <MapPin className="w-3.5 h-3.5 shrink-0" />
// // // // // // // //                     {branch.location || "Location not set"}
// // // // // // // //                   </div>
// // // // // // // //                   {branch.manager && (
// // // // // // // //                     <div className="flex items-center gap-2 mt-1">
// // // // // // // //                       {(() => {
// // // // // // // //                         const mgr = employees.find(
// // // // // // // //                           e => `${e.firstName} ${e.lastName}` === branch.manager
// // // // // // // //                         );
// // // // // // // //                         return mgr ? (
// // // // // // // //                           <EmployeeAvatar
// // // // // // // //                             profilePicture={mgr.profilePicture}
// // // // // // // //                             firstName={mgr.firstName}
// // // // // // // //                             lastName={mgr.lastName}
// // // // // // // //                             className="w-5 h-5"
// // // // // // // //                           />
// // // // // // // //                         ) : null;
// // // // // // // //                       })()}
// // // // // // // //                       <p className="text-xs text-muted-foreground">
// // // // // // // //                         Manager: <span className="font-semibold text-foreground">{branch.manager}</span>
// // // // // // // //                       </p>
// // // // // // // //                     </div>
// // // // // // // //                   )}
// // // // // // // //                 </div>
// // // // // // // //                 <StatusBadge status={branch.status} />
// // // // // // // //               </div>
// // // // // // // //             </CardHeader>
// // // // // // // //             <CardContent>
// // // // // // // //               <div className="grid grid-cols-2 gap-3 mb-4">
// // // // // // // //                 {[
// // // // // // // //                   { label: "Employees", value: branch.totalEmployees || 0, icon: <Users className="w-4 h-4 text-blue-500" /> },
// // // // // // // //                   { label: "Vehicles",  value: branch.totalVehicles  || 0, icon: <Car   className="w-4 h-4 text-violet-500" /> },
// // // // // // // //                 ].map(item => (
// // // // // // // //                   <div key={item.label} className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // // // // // // //                     <div className="flex items-center gap-2 mb-1">{item.icon}<span className="text-xs text-muted-foreground">{item.label}</span></div>
// // // // // // // //                     <p className="text-2xl font-black">{item.value}</p>
// // // // // // // //                   </div>
// // // // // // // //                 ))}
// // // // // // // //               </div>
// // // // // // // //               {branch.phone && (
// // // // // // // //                 <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
// // // // // // // //                   <Phone className="w-3 h-3" />{branch.phone}
// // // // // // // //                 </div>
// // // // // // // //               )}
// // // // // // // //               {branch.email && (
// // // // // // // //                 <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
// // // // // // // //                   <Mail className="w-3 h-3" />{branch.email}
// // // // // // // //                 </div>
// // // // // // // //               )}
// // // // // // // //               <div className="flex gap-2">
// // // // // // // //                 <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewDetails(branch)}>
// // // // // // // //                   <Eye className="w-4 h-4 mr-1" />Details
// // // // // // // //                 </Button>
// // // // // // // //                 {canAdmin && (
// // // // // // // //                   <>
// // // // // // // //                     <Button variant="outline" size="sm" title="Manage employees" onClick={() => openManageEmployees(branch)}>
// // // // // // // //                       <Users className="w-4 h-4" />
// // // // // // // //                     </Button>
// // // // // // // //                     <Button variant="outline" size="sm" title="Manage vehicles" onClick={() => openManageVehicles(branch)}>
// // // // // // // //                       <Car className="w-4 h-4" />
// // // // // // // //                     </Button>
// // // // // // // //                     <Button variant="outline" size="sm" title="Edit" onClick={() => openEdit(branch)}>
// // // // // // // //                       <Edit className="w-4 h-4" />
// // // // // // // //                     </Button>
// // // // // // // //                     <Button
// // // // // // // //                       variant="outline" size="sm" title="Delete" disabled={processing}
// // // // // // // //                       onClick={() => handleDelete(branch.branchId, branch.branchName || "")}
// // // // // // // //                     >
// // // // // // // //                       <Trash2 className="w-4 h-4 text-red-500" />
// // // // // // // //                     </Button>
// // // // // // // //                   </>
// // // // // // // //                 )}
// // // // // // // //               </div>
// // // // // // // //             </CardContent>
// // // // // // // //           </Card>
// // // // // // // //         )) : (
// // // // // // // //           <div className="col-span-full py-16 text-center text-muted-foreground">
// // // // // // // //             <Building2 className="w-10 h-10 mx-auto mb-3 opacity-40" />
// // // // // // // //             <p className="font-medium">{searchTerm ? "No branches match your search" : "No branches yet"}</p>
// // // // // // // //             {!searchTerm && canAdmin && (
// // // // // // // //               <p className="text-sm mt-1 opacity-70">Click <strong>Add Branch</strong> to get started.</p>
// // // // // // // //             )}
// // // // // // // //           </div>
// // // // // // // //         )}
// // // // // // // //       </div>

// // // // // // // //       {/* Edit Dialog */}
// // // // // // // //       {canAdmin && (
// // // // // // // //         <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
// // // // // // // //           <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // // // // // // //             <DialogHeader>
// // // // // // // //               <DialogTitle className="flex items-center gap-2">
// // // // // // // //                 Edit Branch — {selectedBranch?.branchName}
// // // // // // // //                 {selectedBranch && (
// // // // // // // //                   <BranchCodeBadge code={selectedBranch.branchCode || resolveBranchCode(selectedBranch)} />
// // // // // // // //                 )}
// // // // // // // //               </DialogTitle>
// // // // // // // //             </DialogHeader>
// // // // // // // //             <form onSubmit={handleEdit} className="space-y-4 pt-2">
// // // // // // // //               <BranchFormFields isEdit />
// // // // // // // //               <Button type="submit" disabled={processing} className="w-full">
// // // // // // // //                 {processing ? "Saving…" : "Save Changes"}
// // // // // // // //               </Button>
// // // // // // // //             </form>
// // // // // // // //           </DialogContent>
// // // // // // // //         </Dialog>
// // // // // // // //       )}

// // // // // // // //       {/* Details Dialog */}
// // // // // // // //       <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
// // // // // // // //         <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
// // // // // // // //           <DialogHeader>
// // // // // // // //             <DialogTitle className="flex items-center gap-2">
// // // // // // // //               {selectedBranch?.branchName}
// // // // // // // //               {selectedBranch && (
// // // // // // // //                 <BranchCodeBadge code={selectedBranch.branchCode || resolveBranchCode(selectedBranch)} />
// // // // // // // //               )}
// // // // // // // //               <span className="text-muted-foreground font-normal">— Details</span>
// // // // // // // //             </DialogTitle>
// // // // // // // //           </DialogHeader>
// // // // // // // //           {selectedBranch && (
// // // // // // // //             <div className="space-y-5">
// // // // // // // //               <div className="grid grid-cols-2 gap-3">
// // // // // // // //                 {[
// // // // // // // //                   { label: "Employees", value: selectedBranch.totalEmployees || 0, icon: <Users className="w-4 h-4" /> },
// // // // // // // //                   { label: "Vehicles",  value: selectedBranch.totalVehicles  || 0, icon: <Car   className="w-4 h-4" /> },
// // // // // // // //                 ].map(item => (
// // // // // // // //                   <div key={item.label} className="p-3 rounded-xl bg-muted/40">
// // // // // // // //                     <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
// // // // // // // //                       {item.icon}<span className="text-xs">{item.label}</span>
// // // // // // // //                     </div>
// // // // // // // //                     <p className="text-2xl font-black">{item.value}</p>
// // // // // // // //                   </div>
// // // // // // // //                 ))}
// // // // // // // //               </div>

// // // // // // // //               {/* Manager info */}
// // // // // // // //               {selectedBranch.manager && (() => {
// // // // // // // //                 const mgr = employees.find(
// // // // // // // //                   e => `${e.firstName} ${e.lastName}` === selectedBranch.manager
// // // // // // // //                 );
// // // // // // // //                 return (
// // // // // // // //                   <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border/30">
// // // // // // // //                     {mgr ? (
// // // // // // // //                       <EmployeeAvatar
// // // // // // // //                         profilePicture={mgr.profilePicture}
// // // // // // // //                         firstName={mgr.firstName}
// // // // // // // //                         lastName={mgr.lastName}
// // // // // // // //                         className="w-10 h-10"
// // // // // // // //                       />
// // // // // // // //                     ) : (
// // // // // // // //                       <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
// // // // // // // //                         <UserCheck className="w-5 h-5 text-muted-foreground" />
// // // // // // // //                       </div>
// // // // // // // //                     )}
// // // // // // // //                     <div>
// // // // // // // //                       <p className="text-xs text-muted-foreground mb-0.5">Branch Manager</p>
// // // // // // // //                       <p className="font-semibold text-sm">{selectedBranch.manager}</p>
// // // // // // // //                       {mgr?.jobTitle && <p className="text-xs text-muted-foreground">{mgr.jobTitle}</p>}
// // // // // // // //                     </div>
// // // // // // // //                   </div>
// // // // // // // //                 );
// // // // // // // //               })()}

// // // // // // // //               <div className="grid grid-cols-2 gap-4 text-sm">
// // // // // // // //                 {([
// // // // // // // //                   ["Branch Code", selectedBranch.branchCode || resolveBranchCode(selectedBranch)],
// // // // // // // //                   ["Location",    selectedBranch.location],
// // // // // // // //                   ["Phone",       selectedBranch.phone],
// // // // // // // //                   ["Email",       selectedBranch.email],
// // // // // // // //                   ["Status",      selectedBranch.status],
// // // // // // // //                   ["Notes",       (selectedBranch as any).reportsOrNotes],
// // // // // // // //                 ] as [string, string | undefined][]).filter(([, v]) => v && v !== "null").map(([label, value]) => (
// // // // // // // //                   <div key={label}>
// // // // // // // //                     <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
// // // // // // // //                     {label === "Branch Code" ? (
// // // // // // // //                       <BranchCodeBadge code={value!} />
// // // // // // // //                     ) : (
// // // // // // // //                       <p className="font-semibold">{value}</p>
// // // // // // // //                     )}
// // // // // // // //                   </div>
// // // // // // // //                 ))}
// // // // // // // //               </div>

// // // // // // // //               <Tabs defaultValue="employees">
// // // // // // // //                 <TabsList className="w-full">
// // // // // // // //                   <TabsTrigger value="employees" className="flex-1">
// // // // // // // //                     Employees ({selectedBranch.employees?.length || 0})
// // // // // // // //                   </TabsTrigger>
// // // // // // // //                   <TabsTrigger value="vehicles" className="flex-1">
// // // // // // // //                     Vehicles ({selectedBranch.vehicles?.length || 0})
// // // // // // // //                   </TabsTrigger>
// // // // // // // //                 </TabsList>
// // // // // // // //                 <TabsContent value="employees" className="mt-3 space-y-2">
// // // // // // // //                   {(selectedBranch.employees?.length || 0) > 0 ? selectedBranch.employees!.map(emp => {
// // // // // // // //                     const fullEmp = employees.find(e => e.employeeId === emp.employeeId);
// // // // // // // //                     return (
// // // // // // // //                       <div key={emp.employeeId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40 border border-border/30">
// // // // // // // //                         <div className="flex items-center gap-3">
// // // // // // // //                           <EmployeeAvatar
// // // // // // // //                             profilePicture={fullEmp?.profilePicture}
// // // // // // // //                             firstName={emp.firstName}
// // // // // // // //                             lastName={emp.lastName}
// // // // // // // //                             className="w-8 h-8"
// // // // // // // //                           />
// // // // // // // //                           <div>
// // // // // // // //                             <p className="text-sm font-semibold">{emp.firstName} {emp.lastName}</p>
// // // // // // // //                             <p className="text-xs text-muted-foreground">{emp.jobTitle}{emp.department ? ` · ${emp.department}` : ""}</p>
// // // // // // // //                           </div>
// // // // // // // //                         </div>
// // // // // // // //                         <Badge variant="outline" className="text-xs">{emp.status || "Active"}</Badge>
// // // // // // // //                       </div>
// // // // // // // //                     );
// // // // // // // //                   }) : (
// // // // // // // //                     <p className="text-sm text-muted-foreground text-center py-4">No employees assigned.</p>
// // // // // // // //                   )}
// // // // // // // //                 </TabsContent>
// // // // // // // //                 <TabsContent value="vehicles" className="mt-3 space-y-2">
// // // // // // // //                   {(selectedBranch.vehicles?.length || 0) > 0 ? selectedBranch.vehicles!.map(v => (
// // // // // // // //                     <div key={v.vehicleId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40 border border-border/30">
// // // // // // // //                       <div>
// // // // // // // //                         <p className="text-sm font-semibold">{v.registrationNumber}</p>
// // // // // // // //                         <p className="text-xs text-muted-foreground">{v.makeModel}{v.driverName ? ` · ${v.driverName}` : ""}</p>
// // // // // // // //                       </div>
// // // // // // // //                       <Badge variant="outline" className="text-xs">{v.status || "Active"}</Badge>
// // // // // // // //                     </div>
// // // // // // // //                   )) : (
// // // // // // // //                     <p className="text-sm text-muted-foreground text-center py-4">No vehicles assigned.</p>
// // // // // // // //                   )}
// // // // // // // //                 </TabsContent>
// // // // // // // //               </Tabs>
// // // // // // // //               <Button onClick={() => setShowDetailsDialog(false)} className="w-full">Close</Button>
// // // // // // // //             </div>
// // // // // // // //           )}
// // // // // // // //         </DialogContent>
// // // // // // // //       </Dialog>

// // // // // // // //       {/* Manage Employees Dialog */}
// // // // // // // //       {canAdmin && (
// // // // // // // //         <Dialog open={showEmpDialog} onOpenChange={setShowEmpDialog}>
// // // // // // // //           <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
// // // // // // // //             <DialogHeader>
// // // // // // // //               <DialogTitle className="flex items-center gap-2">
// // // // // // // //                 Manage Employees — {selectedBranch?.branchName}
// // // // // // // //                 {selectedBranch && (
// // // // // // // //                   <BranchCodeBadge code={selectedBranch.branchCode || resolveBranchCode(selectedBranch)} />
// // // // // // // //                 )}
// // // // // // // //               </DialogTitle>
// // // // // // // //             </DialogHeader>
// // // // // // // //             {selectedBranch && (
// // // // // // // //               <div className="space-y-5">
// // // // // // // //                 <div>
// // // // // // // //                   <p className="text-sm font-semibold mb-2">Assigned ({selectedBranch.employees?.length || 0})</p>
// // // // // // // //                   {(selectedBranch.employees?.length || 0) > 0 ? (
// // // // // // // //                     <div className="space-y-2">
// // // // // // // //                       {selectedBranch.employees!.map(emp => {
// // // // // // // //                         const fullEmp = employees.find(e => e.employeeId === emp.employeeId);
// // // // // // // //                         return (
// // // // // // // //                           <div key={emp.employeeId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40">
// // // // // // // //                             <div className="flex items-center gap-3">
// // // // // // // //                               <EmployeeAvatar
// // // // // // // //                                 profilePicture={fullEmp?.profilePicture}
// // // // // // // //                                 firstName={emp.firstName}
// // // // // // // //                                 lastName={emp.lastName}
// // // // // // // //                                 className="w-8 h-8"
// // // // // // // //                               />
// // // // // // // //                               <div>
// // // // // // // //                                 <p className="text-sm font-semibold">{emp.firstName} {emp.lastName}</p>
// // // // // // // //                                 <p className="text-xs text-muted-foreground">{emp.jobTitle}</p>
// // // // // // // //                               </div>
// // // // // // // //                             </div>
// // // // // // // //                             <Button size="sm" variant="destructive" disabled={processing} onClick={() => handleUnassignEmployee(emp.employeeId)}>
// // // // // // // //                               <X className="w-3 h-3 mr-1" />Remove
// // // // // // // //                             </Button>
// // // // // // // //                           </div>
// // // // // // // //                         );
// // // // // // // //                       })}
// // // // // // // //                     </div>
// // // // // // // //                   ) : (
// // // // // // // //                     <p className="text-sm text-muted-foreground py-2">No employees assigned.</p>
// // // // // // // //                   )}
// // // // // // // //                 </div>
// // // // // // // //                 <div>
// // // // // // // //                   <p className="text-sm font-semibold mb-2">Available ({availableEmployees.length})</p>
// // // // // // // //                   {availableEmployees.length > 0 ? (
// // // // // // // //                     <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
// // // // // // // //                       {availableEmployees.map(emp => {
// // // // // // // //                         const fullEmp = employees.find(e => e.employeeId === emp.employeeId);
// // // // // // // //                         return (
// // // // // // // //                           <div key={emp.employeeId} className="flex items-center justify-between p-2.5 rounded-lg border border-border/40">
// // // // // // // //                             <div className="flex items-center gap-3">
// // // // // // // //                               <EmployeeAvatar
// // // // // // // //                                 profilePicture={fullEmp?.profilePicture}
// // // // // // // //                                 firstName={emp.firstName}
// // // // // // // //                                 lastName={emp.lastName}
// // // // // // // //                                 className="w-8 h-8"
// // // // // // // //                               />
// // // // // // // //                               <div>
// // // // // // // //                                 <p className="text-sm font-semibold">{emp.firstName} {emp.lastName}</p>
// // // // // // // //                                 <p className="text-xs text-muted-foreground">{emp.jobTitle}</p>
// // // // // // // //                               </div>
// // // // // // // //                             </div>
// // // // // // // //                             <Button size="sm" disabled={processing} onClick={() => handleAssignEmployee(emp.employeeId)}>
// // // // // // // //                               <Plus className="w-3 h-3 mr-1" />Assign
// // // // // // // //                             </Button>
// // // // // // // //                           </div>
// // // // // // // //                         );
// // // // // // // //                       })}
// // // // // // // //                     </div>
// // // // // // // //                   ) : (
// // // // // // // //                     <p className="text-sm text-muted-foreground py-2">All employees are already assigned.</p>
// // // // // // // //                   )}
// // // // // // // //                 </div>
// // // // // // // //                 <Button onClick={() => setShowEmpDialog(false)} className="w-full">Done</Button>
// // // // // // // //               </div>
// // // // // // // //             )}
// // // // // // // //           </DialogContent>
// // // // // // // //         </Dialog>
// // // // // // // //       )}

// // // // // // // //       {/* Manage Vehicles Dialog */}
// // // // // // // //       {canAdmin && (
// // // // // // // //         <Dialog open={showVehDialog} onOpenChange={setShowVehDialog}>
// // // // // // // //           <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
// // // // // // // //             <DialogHeader>
// // // // // // // //               <DialogTitle className="flex items-center gap-2">
// // // // // // // //                 Manage Vehicles — {selectedBranch?.branchName}
// // // // // // // //                 {selectedBranch && (
// // // // // // // //                   <BranchCodeBadge code={selectedBranch.branchCode || resolveBranchCode(selectedBranch)} />
// // // // // // // //                 )}
// // // // // // // //               </DialogTitle>
// // // // // // // //             </DialogHeader>
// // // // // // // //             {selectedBranch && (
// // // // // // // //               <div className="space-y-5">
// // // // // // // //                 <div>
// // // // // // // //                   <p className="text-sm font-semibold mb-2">Assigned ({selectedBranch.vehicles?.length || 0})</p>
// // // // // // // //                   {(selectedBranch.vehicles?.length || 0) > 0 ? (
// // // // // // // //                     <div className="space-y-2">
// // // // // // // //                       {selectedBranch.vehicles!.map(v => (
// // // // // // // //                         <div key={v.vehicleId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40">
// // // // // // // //                           <div>
// // // // // // // //                             <p className="text-sm font-semibold">{v.registrationNumber}</p>
// // // // // // // //                             <p className="text-xs text-muted-foreground">{v.makeModel}</p>
// // // // // // // //                           </div>
// // // // // // // //                           <Button size="sm" variant="destructive" disabled={processing} onClick={() => handleUnassignVehicle(v.vehicleId)}>
// // // // // // // //                             <X className="w-3 h-3 mr-1" />Remove
// // // // // // // //                           </Button>
// // // // // // // //                         </div>
// // // // // // // //                       ))}
// // // // // // // //                     </div>
// // // // // // // //                   ) : (
// // // // // // // //                     <p className="text-sm text-muted-foreground py-2">No vehicles assigned.</p>
// // // // // // // //                   )}
// // // // // // // //                 </div>
// // // // // // // //                 <div>
// // // // // // // //                   <p className="text-sm font-semibold mb-2">Available ({availableVehicles.length})</p>
// // // // // // // //                   {availableVehicles.length > 0 ? (
// // // // // // // //                     <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
// // // // // // // //                       {availableVehicles.map(v => (
// // // // // // // //                         <div key={v.vehicleId} className="flex items-center justify-between p-2.5 rounded-lg border border-border/40">
// // // // // // // //                           <div>
// // // // // // // //                             <p className="text-sm font-semibold">{v.registrationNumber}</p>
// // // // // // // //                             <p className="text-xs text-muted-foreground">{v.makeModel}</p>
// // // // // // // //                           </div>
// // // // // // // //                           <Button size="sm" disabled={processing} onClick={() => handleAssignVehicle(v.vehicleId)}>
// // // // // // // //                             <Plus className="w-3 h-3 mr-1" />Assign
// // // // // // // //                           </Button>
// // // // // // // //                         </div>
// // // // // // // //                       ))}
// // // // // // // //                     </div>
// // // // // // // //                   ) : (
// // // // // // // //                     <p className="text-sm text-muted-foreground py-2">All vehicles are already assigned.</p>
// // // // // // // //                   )}
// // // // // // // //                 </div>
// // // // // // // //                 <Button onClick={() => setShowVehDialog(false)} className="w-full">Done</Button>
// // // // // // // //               </div>
// // // // // // // //             )}
// // // // // // // //           </DialogContent>
// // // // // // // //         </Dialog>
// // // // // // // //       )}

// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default Branches;





// // // // // // // // src/pages/Branches.tsx
// // // // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // // // // // import { Button } from "@/components/ui/button";
// // // // // // // import { Badge } from "@/components/ui/badge";
// // // // // // // import { Input } from "@/components/ui/input";
// // // // // // // import { Label } from "@/components/ui/label";
// // // // // // // import { Textarea } from "@/components/ui/textarea";
// // // // // // // import {
// // // // // // //   Building2, Users, Car, MapPin, Plus, Eye, Trash2,
// // // // // // //   X, Phone, Mail, Edit, CheckCircle2, XCircle, UserCheck,
// // // // // // //   Search, Hash, RefreshCw, AlertCircle,
// // // // // // // } from "lucide-react";
// // // // // // // import {
// // // // // // //   Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
// // // // // // // } from "@/components/ui/dialog";
// // // // // // // import {
// // // // // // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // // // // // } from "@/components/ui/select";
// // // // // // // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // // // // // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // // // // // import branchService, {
// // // // // // //   Branch, BranchWithDetails, EmployeeDTO, VehicleDTO,
// // // // // // // } from "@/services/branchService";
// // // // // // // import employeeService, { Employee } from "@/services/employeeService";
// // // // // // // import { useAuth } from "@/contexts/AuthContext";
// // // // // // // import { useToast } from "@/hooks/use-toast";

// // // // // // // // ─── All RITCO Branches with Codes and Locations ──────────────────────────────
// // // // // // // const RITCO_BRANCHES_DATA = [
// // // // // // //   { name: "Nyabugogo Bus Park", code: "KGL-001", province: "Kigali City" },
// // // // // // //   { name: "Nyamirambo",         code: "KGL-002", province: "Kigali City" },
// // // // // // //   { name: "Nyanza–Kicukiro",    code: "KGL-003", province: "Kigali City" },
// // // // // // //   { name: "Musanze",            code: "NOR-001", province: "Northern Province" },
// // // // // // //   { name: "Gicumbi",            code: "NOR-002", province: "Northern Province" },
// // // // // // //   { name: "Base",               code: "NOR-003", province: "Northern Province" },
// // // // // // //   { name: "Mukamira",           code: "NOR-004", province: "Northern Province" },
// // // // // // //   { name: "Rubavu",             code: "WST-001", province: "Western Province" },
// // // // // // //   { name: "Karongi",            code: "WST-002", province: "Western Province" },
// // // // // // //   { name: "Ngororero",          code: "WST-003", province: "Western Province" },
// // // // // // //   { name: "Rusizi",             code: "WST-004", province: "Western Province" },
// // // // // // //   { name: "Nyamasheke",         code: "WST-005", province: "Western Province" },
// // // // // // //   { name: "Muhanga",            code: "STH-001", province: "Southern Province" },
// // // // // // //   { name: "Ruhango",            code: "STH-002", province: "Southern Province" },
// // // // // // //   { name: "Nyanza",             code: "STH-003", province: "Southern Province" },
// // // // // // //   { name: "Huye",               code: "STH-004", province: "Southern Province" },
// // // // // // //   { name: "Nyamagabe",          code: "STH-005", province: "Southern Province" },
// // // // // // //   { name: "Kamembe",            code: "STH-006", province: "Southern Province" },
// // // // // // //   { name: "Rwamagana",          code: "EST-001", province: "Eastern Province" },
// // // // // // //   { name: "Kayonza",            code: "EST-002", province: "Eastern Province" },
// // // // // // //   { name: "Kagitumba",          code: "EST-003", province: "Eastern Province" },
// // // // // // //   { name: "Nyagatare",          code: "EST-004", province: "Eastern Province" },
// // // // // // //   { name: "Rusumo",             code: "EST-005", province: "Eastern Province" },
// // // // // // // ];

// // // // // // // const PROVINCE_ICONS: Record<string, string> = {
// // // // // // //   "Kigali City":       "🏙️",
// // // // // // //   "Northern Province": "🌄",
// // // // // // //   "Western Province":  "🌊",
// // // // // // //   "Southern Province": "🌾",
// // // // // // //   "Eastern Province":  "🌅",
// // // // // // // };

// // // // // // // const PROVINCE_ORDER = [
// // // // // // //   "Kigali City",
// // // // // // //   "Northern Province",
// // // // // // //   "Western Province",
// // // // // // //   "Southern Province",
// // // // // // //   "Eastern Province",
// // // // // // // ];

// // // // // // // // Group branches by province
// // // // // // // const BRANCHES_BY_PROVINCE: Record<string, typeof RITCO_BRANCHES_DATA> = {};
// // // // // // // RITCO_BRANCHES_DATA.forEach(branch => {
// // // // // // //   if (!BRANCHES_BY_PROVINCE[branch.province]) {
// // // // // // //     BRANCHES_BY_PROVINCE[branch.province] = [];
// // // // // // //   }
// // // // // // //   BRANCHES_BY_PROVINCE[branch.province].push(branch);
// // // // // // // });

// // // // // // // // Helper functions
// // // // // // // const getProvince = (branchName: string): string => {
// // // // // // //   const found = RITCO_BRANCHES_DATA.find(b => b.name === branchName);
// // // // // // //   return found?.province || "Other";
// // // // // // // };

// // // // // // // const getBranchCode = (branchName: string): string => {
// // // // // // //   const found = RITCO_BRANCHES_DATA.find(b => b.name === branchName);
// // // // // // //   return found?.code || "";
// // // // // // // };

// // // // // // // // ─── Branch Code Badge ────────────────────────────────────────────────────────
// // // // // // // const BranchCodeBadge = ({ code }: { code: string }) => (
// // // // // // //   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 text-xs font-mono font-semibold tracking-wide">
// // // // // // //     <Hash className="w-2.5 h-2.5" />
// // // // // // //     {code}
// // // // // // //   </span>
// // // // // // // );

// // // // // // // // ─── Status Badge ─────────────────────────────────────────────────────────────
// // // // // // // const StatusBadge = ({ status = "Active" }: { status?: string }) => (
// // // // // // //   <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
// // // // // // //     status === "Active"
// // // // // // //       ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
// // // // // // //       : "bg-slate-100 text-slate-600"
// // // // // // //   }`}>
// // // // // // //     {status === "Active" ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
// // // // // // //     {status}
// // // // // // //   </span>
// // // // // // // );

// // // // // // // // ─── Employee Avatar ──────────────────────────────────────────────────────────
// // // // // // // const EmployeeAvatar = ({
// // // // // // //   profilePicture, firstName, lastName,
// // // // // // //   className = "w-8 h-8",
// // // // // // // }: {
// // // // // // //   profilePicture?: string | null;
// // // // // // //   firstName?: string;
// // // // // // //   lastName?: string;
// // // // // // //   className?: string;
// // // // // // // }) => {
// // // // // // //   const src = profilePicture
// // // // // // //     ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
// // // // // // //     : null;
// // // // // // //   return (
// // // // // // //     <Avatar className={className}>
// // // // // // //       {src && <AvatarImage src={src} className="object-cover" />}
// // // // // // //       <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-600 text-white text-xs font-semibold">
// // // // // // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // // // // // //       </AvatarFallback>
// // // // // // //     </Avatar>
// // // // // // //   );
// // // // // // // };

// // // // // // // // ─── Manager Picker Dialog ────────────────────────────────────────────────────
// // // // // // // interface ManagerPickerProps {
// // // // // // //   employees: Employee[];
// // // // // // //   selectedId: string;
// // // // // // //   selectedName: string;
// // // // // // //   onSelect: (id: string, name: string) => void;
// // // // // // // }

// // // // // // // const ManagerPicker: React.FC<ManagerPickerProps> = ({
// // // // // // //   employees, selectedId, selectedName, onSelect,
// // // // // // // }) => {
// // // // // // //   const [open, setOpen] = useState(false);
// // // // // // //   const [query, setQuery] = useState("");

// // // // // // //   const filtered = employees.filter(emp => {
// // // // // // //     const full = `${emp.firstName} ${emp.lastName} ${emp.jobTitle ?? ""} ${emp.department ?? ""}`.toLowerCase();
// // // // // // //     return full.includes(query.toLowerCase());
// // // // // // //   });

// // // // // // //   const handlePick = (emp: Employee) => {
// // // // // // //     onSelect(String(emp.employeeId), `${emp.firstName} ${emp.lastName}`);
// // // // // // //     setOpen(false);
// // // // // // //     setQuery("");
// // // // // // //   };

// // // // // // //   const handleClear = (e: React.MouseEvent) => {
// // // // // // //     e.stopPropagation();
// // // // // // //     onSelect("", "");
// // // // // // //   };

// // // // // // //   const selected = selectedId
// // // // // // //     ? employees.find(e => String(e.employeeId) === selectedId)
// // // // // // //     : null;

// // // // // // //   return (
// // // // // // //     <Dialog open={open} onOpenChange={setOpen}>
// // // // // // //       <DialogTrigger asChild>
// // // // // // //         <button
// // // // // // //           type="button"
// // // // // // //           className="w-full flex items-center gap-3 px-3 py-2 rounded-md border border-input bg-background text-sm hover:bg-muted/50 transition-colors text-left"
// // // // // // //         >
// // // // // // //           {selected ? (
// // // // // // //             <>
// // // // // // //               <EmployeeAvatar
// // // // // // //                 profilePicture={selected.profilePicture}
// // // // // // //                 firstName={selected.firstName}
// // // // // // //                 lastName={selected.lastName}
// // // // // // //                 className="w-7 h-7 shrink-0"
// // // // // // //               />
// // // // // // //               <div className="flex-1 min-w-0">
// // // // // // //                 <p className="font-medium truncate">{selected.firstName} {selected.lastName}</p>
// // // // // // //                 {selected.jobTitle && (
// // // // // // //                   <p className="text-xs text-muted-foreground truncate">{selected.jobTitle}</p>
// // // // // // //                 )}
// // // // // // //               </div>
// // // // // // //               <span
// // // // // // //                 role="button"
// // // // // // //                 tabIndex={0}
// // // // // // //                 onClick={handleClear}
// // // // // // //                 onKeyDown={e => e.key === "Enter" && handleClear(e as unknown as React.MouseEvent)}
// // // // // // //                 className="ml-auto text-muted-foreground hover:text-foreground"
// // // // // // //               >
// // // // // // //                 <X className="w-3.5 h-3.5" />
// // // // // // //               </span>
// // // // // // //             </>
// // // // // // //           ) : (
// // // // // // //             <>
// // // // // // //               <UserCheck className="w-4 h-4 text-muted-foreground shrink-0" />
// // // // // // //               <span className="text-muted-foreground">
// // // // // // //                 {selectedName || "Select from existing employees…"}
// // // // // // //               </span>
// // // // // // //             </>
// // // // // // //           )}
// // // // // // //         </button>
// // // // // // //       </DialogTrigger>

// // // // // // //       <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden">
// // // // // // //         <DialogHeader className="px-4 pt-4 pb-3 border-b">
// // // // // // //           <DialogTitle className="text-sm font-semibold">Select Branch Manager</DialogTitle>
// // // // // // //         </DialogHeader>

// // // // // // //         <div className="px-3 py-2 border-b">
// // // // // // //           <div className="relative">
// // // // // // //             <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
// // // // // // //             <Input
// // // // // // //               autoFocus
// // // // // // //               placeholder="Search by name, job title…"
// // // // // // //               value={query}
// // // // // // //               onChange={e => setQuery(e.target.value)}
// // // // // // //               className="pl-8 h-8 text-sm"
// // // // // // //             />
// // // // // // //           </div>
// // // // // // //         </div>

// // // // // // //         <div className="max-h-72 overflow-y-auto py-1">
// // // // // // //           {filtered.length === 0 ? (
// // // // // // //             <p className="text-sm text-muted-foreground text-center py-6">No employees found.</p>
// // // // // // //           ) : (
// // // // // // //             filtered.map(emp => {
// // // // // // //               const isSelected = String(emp.employeeId) === selectedId;
// // // // // // //               return (
// // // // // // //                 <button
// // // // // // //                   key={emp.employeeId}
// // // // // // //                   type="button"
// // // // // // //                   onClick={() => handlePick(emp)}
// // // // // // //                   className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted/60 transition-colors ${
// // // // // // //                     isSelected ? "bg-primary/5" : ""
// // // // // // //                   }`}
// // // // // // //                 >
// // // // // // //                   <EmployeeAvatar
// // // // // // //                     profilePicture={emp.profilePicture}
// // // // // // //                     firstName={emp.firstName}
// // // // // // //                     lastName={emp.lastName}
// // // // // // //                     className="w-8 h-8 shrink-0"
// // // // // // //                   />
// // // // // // //                   <div className="flex-1 min-w-0">
// // // // // // //                     <p className="text-sm font-medium truncate">
// // // // // // //                       {emp.firstName} {emp.lastName}
// // // // // // //                     </p>
// // // // // // //                     <p className="text-xs text-muted-foreground truncate">
// // // // // // //                       {[emp.jobTitle, emp.department, emp.branchName]
// // // // // // //                         .filter(Boolean)
// // // // // // //                         .join(" · ")}
// // // // // // //                     </p>
// // // // // // //                   </div>
// // // // // // //                   {isSelected && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
// // // // // // //                 </button>
// // // // // // //               );
// // // // // // //             })
// // // // // // //           )}
// // // // // // //         </div>

// // // // // // //         <div className="px-4 py-2.5 border-t bg-muted/30">
// // // // // // //           <p className="text-xs text-muted-foreground flex items-center gap-1.5">
// // // // // // //             <Mail className="w-3 h-3" />
// // // // // // //             A notification email will be sent to the selected manager.
// // // // // // //           </p>
// // // // // // //         </div>
// // // // // // //       </DialogContent>
// // // // // // //     </Dialog>
// // // // // // //   );
// // // // // // // };
// // // // // // // // Add this function in Branches.tsx
// // // // // // // const refreshBranchCounts = useCallback(async () => {
// // // // // // //   try {
// // // // // // //     // Refresh the branches list to get updated employee counts
// // // // // // //     await fetchAll();
// // // // // // //   } catch (err) {
// // // // // // //     console.error("Error refreshing branch counts:", err);
// // // // // // //   }
// // // // // // // }, [fetchAll]);
// // // // // // // // ─── Default Form ─────────────────────────────────────────────────────────────
// // // // // // // const emptyForm = {
// // // // // // //   branchName: "", location: "", manager: "", managerId: "",
// // // // // // //   phone: "", email: "", status: "Active", reportsOrNotes: "",
// // // // // // // };

// // // // // // // // ─── Main Component ───────────────────────────────────────────────────────────
// // // // // // // const Branches = () => {
// // // // // // //   const { user } = useAuth();
// // // // // // //   const { toast } = useToast();
// // // // // // //   const [branches, setBranches] = useState<Branch[]>([]);
// // // // // // //   const [employees, setEmployees] = useState<Employee[]>([]);
// // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // //   const [initializing, setInitializing] = useState(false);
// // // // // // //   const [searchTerm, setSearchTerm] = useState("");
// // // // // // //   const [showCreateDialog, setShowCreateDialog] = useState(false);
// // // // // // //   const [showEditDialog, setShowEditDialog] = useState(false);
// // // // // // //   const [showDetailsDialog, setShowDetailsDialog] = useState(false);
// // // // // // //   const [showEmpDialog, setShowEmpDialog] = useState(false);
// // // // // // //   const [showVehDialog, setShowVehDialog] = useState(false);
// // // // // // //   const [selectedBranch, setSelectedBranch] = useState<BranchWithDetails | null>(null);
// // // // // // //   const [availableEmployees, setAvailableEmployees] = useState<EmployeeDTO[]>([]);
// // // // // // //   const [availableVehicles, setAvailableVehicles] = useState<VehicleDTO[]>([]);
// // // // // // //   const [processing, setProcessing] = useState(false);
// // // // // // //   const [formData, setFormData] = useState({ ...emptyForm });
// // // // // // //   const canAdmin = user?.role === "admin";

// // // // // // //   // ─── Initialize all RITCO branches in the database ──────────────────────────
// // // // // // //   const initializeBranches = async () => {
// // // // // // //     setInitializing(true);
// // // // // // //     let createdCount = 0;
    
// // // // // // //     try {
// // // // // // //       const existingBranches = await branchService.getAllBranches();
// // // // // // //       const existingNames = new Set(existingBranches.map(b => b.branchName));
      
// // // // // // //       const branchesToCreate = RITCO_BRANCHES_DATA.filter(
// // // // // // //         branch => !existingNames.has(branch.name)
// // // // // // //       );

// // // // // // //       if (branchesToCreate.length > 0) {
// // // // // // //         for (const branch of branchesToCreate) {
// // // // // // //           try {
// // // // // // //             await branchService.createBranch({
// // // // // // //               branchName: branch.name,
// // // // // // //               branchCode: branch.code,
// // // // // // //               location: branch.province,
// // // // // // //               status: "Active",
// // // // // // //               totalEmployees: 0,
// // // // // // //               totalVehicles: 0,
// // // // // // //             });
// // // // // // //             createdCount++;
// // // // // // //           } catch (err) {
// // // // // // //             console.error(`Failed to create branch ${branch.name}:`, err);
// // // // // // //           }
// // // // // // //         }
        
// // // // // // //         if (createdCount > 0) {
// // // // // // //           toast({ 
// // // // // // //             title: "Branches Initialized", 
// // // // // // //             description: `Created ${createdCount} new branches.` 
// // // // // // //           });
// // // // // // //         }
// // // // // // //       }
      
// // // // // // //       await fetchAll();
// // // // // // //     } catch (err) {
// // // // // // //       console.error("Initialization error:", err);
// // // // // // //       toast({ 
// // // // // // //         title: "Initialization Error", 
// // // // // // //         description: "Could not initialize branches. Please check your backend connection.", 
// // // // // // //         variant: "destructive" 
// // // // // // //       });
// // // // // // //     } finally {
// // // // // // //       setInitializing(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   // ─── Data Fetching ──────────────────────────────────────────────────────────
// // // // // // //   const fetchAll = useCallback(async () => {
// // // // // // //     try {
// // // // // // //       setLoading(true);
// // // // // // //       console.log("Fetching branches...");
      
// // // // // // //       let branchData: Branch[] = [];
      
// // // // // // //       try {
// // // // // // //         branchData = await branchService.getAllBranches();
// // // // // // //         console.log("Branches fetched:", branchData.length);
// // // // // // //       } catch (apiError) {
// // // // // // //         console.error("API failed, using local branch data:", apiError);
// // // // // // //         // Use local branch data as fallback
// // // // // // //         branchData = RITCO_BRANCHES_DATA.map((b, index) => ({
// // // // // // //           branchId: index + 1,
// // // // // // //           branchName: b.name,
// // // // // // //           branchCode: b.code,
// // // // // // //           location: b.province,
// // // // // // //           status: "Active",
// // // // // // //           totalEmployees: 0,
// // // // // // //           totalVehicles: 0,
// // // // // // //         }));
// // // // // // //         toast({
// // // // // // //           title: "Using Sample Data",
// // // // // // //           description: "Connected to sample branch data. Backend API is not available.",
// // // // // // //           variant: "default"
// // // // // // //         });
// // // // // // //       }
      
// // // // // // //       const empData = await employeeService.getAllEmployees();
// // // // // // //       console.log("Employees fetched:", empData.length);
      
// // // // // // //       setBranches(branchData);
// // // // // // //       setEmployees(empData);
      
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       console.error("Fetch error:", e);
// // // // // // //       toast({ 
// // // // // // //         title: "Error", 
// // // // // // //         description: e.message || "Failed to load data", 
// // // // // // //         variant: "destructive" 
// // // // // // //       });
// // // // // // //     } finally { 
// // // // // // //       setLoading(false); 
// // // // // // //     }
// // // // // // //   }, [toast]);

// // // // // // //   useEffect(() => { 
// // // // // // //     fetchAll(); 
// // // // // // //   }, []);

// // // // // // //   // ─── Form Helpers ───────────────────────────────────────────────────────────
// // // // // // //   const handleBranchNameChange = (branchName: string) => {
// // // // // // //     setFormData(f => ({ 
// // // // // // //       ...f, 
// // // // // // //       branchName, 
// // // // // // //       location: getProvince(branchName),
// // // // // // //     }));
// // // // // // //   };

// // // // // // //   const handleManagerSelect = (managerId: string, managerName: string) => {
// // // // // // //     const emp = employees.find(e => String(e.employeeId) === managerId);
// // // // // // //     setFormData(f => ({ ...f, managerId, manager: managerName }));
// // // // // // //   };

// // // // // // //   // ─── CRUD Handlers ──────────────────────────────────────────────────────────
// // // // // // //   const handleCreate = async (e: React.FormEvent) => {
// // // // // // //     e.preventDefault();
// // // // // // //     if (!formData.branchName) {
// // // // // // //       toast({ title: "Required", description: "Select a branch name", variant: "destructive" }); 
// // // // // // //       return;
// // // // // // //     }
// // // // // // //     try {
// // // // // // //       setProcessing(true);
// // // // // // //       await branchService.createBranch({
// // // // // // //         branchName: formData.branchName,
// // // // // // //         branchCode: getBranchCode(formData.branchName),
// // // // // // //         location: formData.location,
// // // // // // //         manager: formData.manager,
// // // // // // //         phone: formData.phone,
// // // // // // //         email: formData.email,
// // // // // // //         status: formData.status,
// // // // // // //         reportsOrNotes: formData.reportsOrNotes,
// // // // // // //       });
// // // // // // //       toast({ title: "Branch created", description: `${formData.branchName} added successfully.` });
// // // // // // //       setFormData({ ...emptyForm });
// // // // // // //       setShowCreateDialog(false);
// // // // // // //       await fetchAll();
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     } finally { setProcessing(false); }
// // // // // // //   };

// // // // // // //   const openEdit = (branch: Branch) => {
// // // // // // //     setFormData({
// // // // // // //       branchName: branch.branchName || "", 
// // // // // // //       location: branch.location || "",
// // // // // // //       manager: branch.manager || "", 
// // // // // // //       managerId: "",
// // // // // // //       phone: branch.phone || "", 
// // // // // // //       email: branch.email || "",
// // // // // // //       status: branch.status || "Active",
// // // // // // //       reportsOrNotes: (branch as any).reportsOrNotes || "",
// // // // // // //     });
// // // // // // //     setSelectedBranch(branch as BranchWithDetails);
// // // // // // //     setShowEditDialog(true);
// // // // // // //   };

// // // // // // //   const handleEdit = async (e: React.FormEvent) => {
// // // // // // //     e.preventDefault();
// // // // // // //     if (!selectedBranch?.branchId) return;
// // // // // // //     try {
// // // // // // //       setProcessing(true);
// // // // // // //       await branchService.updateBranch(selectedBranch.branchId, {
// // // // // // //         branchName: formData.branchName,
// // // // // // //         branchCode: getBranchCode(formData.branchName) || selectedBranch.branchCode,
// // // // // // //         location: formData.location,
// // // // // // //         manager: formData.manager,
// // // // // // //         phone: formData.phone,
// // // // // // //         email: formData.email,
// // // // // // //         status: formData.status,
// // // // // // //         reportsOrNotes: formData.reportsOrNotes,
// // // // // // //       });
// // // // // // //       toast({ title: "Branch updated" });
// // // // // // //       setShowEditDialog(false);
// // // // // // //       await fetchAll();
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     } finally { setProcessing(false); }
// // // // // // //   };

// // // // // // //   const handleDelete = async (branchId: number | undefined, name: string) => {
// // // // // // //     if (!branchId || !window.confirm(`Delete "${name}"? This action cannot be undone.`)) return;
// // // // // // //     try {
// // // // // // //       setProcessing(true);
// // // // // // //       await branchService.deleteBranch(branchId);
// // // // // // //       toast({ title: "Deleted", description: `${name} removed successfully.` });
// // // // // // //       await fetchAll();
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     } finally { setProcessing(false); }
// // // // // // //   };

// // // // // // //   const handleViewDetails = async (branch: Branch) => {
// // // // // // //     if (!branch.branchId) return;
// // // // // // //     try {
// // // // // // //       const details = await branchService.getBranchDetails(branch.branchId);
// // // // // // //       setSelectedBranch(details);
// // // // // // //       setShowDetailsDialog(true);
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const openManageEmployees = async (branch: Branch) => {
// // // // // // //     if (!branch.branchId) return;
// // // // // // //     try {
// // // // // // //       const [empList, details] = await Promise.all([
// // // // // // //         branchService.getAvailableEmployees(),
// // // // // // //         branchService.getBranchDetails(branch.branchId),
// // // // // // //       ]);
// // // // // // //       setAvailableEmployees(empList);
// // // // // // //       setSelectedBranch(details);
// // // // // // //       setShowEmpDialog(true);
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const openManageVehicles = async (branch: Branch) => {
// // // // // // //     if (!branch.branchId) return;
// // // // // // //     try {
// // // // // // //       const [vehList, details] = await Promise.all([
// // // // // // //         branchService.getAvailableVehicles(),
// // // // // // //         branchService.getBranchDetails(branch.branchId),
// // // // // // //       ]);
// // // // // // //       setAvailableVehicles(vehList);
// // // // // // //       setSelectedBranch(details);
// // // // // // //       setShowVehDialog(true);
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleAssignEmployee = async (employeeId: number | undefined) => {
// // // // // // //     if (!selectedBranch?.branchId || !employeeId) return;
// // // // // // //     try {
// // // // // // //       setProcessing(true);
// // // // // // //       await branchService.assignEmployeeToBranch(selectedBranch.branchId, employeeId);
// // // // // // //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// // // // // // //       setSelectedBranch(updated);
// // // // // // //       setAvailableEmployees(prev => prev.filter(e => e.employeeId !== employeeId));
// // // // // // //       await fetchAll();
// // // // // // //       toast({ title: "Success", description: "Employee assigned successfully" });
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     } finally { setProcessing(false); }
// // // // // // //   };

// // // // // // //   const handleUnassignEmployee = async (employeeId: number | undefined) => {
// // // // // // //     if (!selectedBranch?.branchId || !employeeId) return;
// // // // // // //     try {
// // // // // // //       setProcessing(true);
// // // // // // //       await branchService.unassignEmployeeFromBranch(selectedBranch.branchId, employeeId);
// // // // // // //       const [updated, empList] = await Promise.all([
// // // // // // //         branchService.getBranchDetails(selectedBranch.branchId),
// // // // // // //         branchService.getAvailableEmployees(),
// // // // // // //       ]);
// // // // // // //       setSelectedBranch(updated);
// // // // // // //       setAvailableEmployees(empList);
// // // // // // //       await fetchAll();
// // // // // // //       toast({ title: "Success", description: "Employee removed from branch" });
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     } finally { setProcessing(false); }
// // // // // // //   };

// // // // // // //   const handleAssignVehicle = async (vehicleId: number | undefined) => {
// // // // // // //     if (!selectedBranch?.branchId || !vehicleId) return;
// // // // // // //     try {
// // // // // // //       setProcessing(true);
// // // // // // //       await branchService.assignVehicleToBranch(selectedBranch.branchId, vehicleId);
// // // // // // //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// // // // // // //       setSelectedBranch(updated);
// // // // // // //       setAvailableVehicles(prev => prev.filter(v => v.vehicleId !== vehicleId));
// // // // // // //       await fetchAll();
// // // // // // //       toast({ title: "Success", description: "Vehicle assigned successfully" });
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     } finally { setProcessing(false); }
// // // // // // //   };

// // // // // // //   const handleUnassignVehicle = async (vehicleId: number | undefined) => {
// // // // // // //     if (!selectedBranch?.branchId || !vehicleId) return;
// // // // // // //     try {
// // // // // // //       setProcessing(true);
// // // // // // //       await branchService.unassignVehicleFromBranch(selectedBranch.branchId, vehicleId);
// // // // // // //       const [updated, vehList] = await Promise.all([
// // // // // // //         branchService.getBranchDetails(selectedBranch.branchId),
// // // // // // //         branchService.getAvailableVehicles(),
// // // // // // //       ]);
// // // // // // //       setSelectedBranch(updated);
// // // // // // //       setAvailableVehicles(vehList);
// // // // // // //       await fetchAll();
// // // // // // //       toast({ title: "Success", description: "Vehicle removed from branch" });
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     } finally { setProcessing(false); }
// // // // // // //   };

// // // // // // //   // ─── Derived Stats ──────────────────────────────────────────────────────────
// // // // // // //   const totalEmployees = branches.reduce((a, b) => a + (b.totalEmployees || 0), 0);
// // // // // // //   const totalVehicles  = branches.reduce((a, b) => a + (b.totalVehicles  || 0), 0);
// // // // // // //   const activeBranches = branches.filter(b => (b.status || "Active") === "Active").length;

// // // // // // //   const filtered = branches.filter(b =>
// // // // // // //     b.branchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // //     b.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // //     b.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // //     (b.branchCode || "").toLowerCase().includes(searchTerm.toLowerCase())
// // // // // // //   );

// // // // // // //   // ─── Branch Name Select (grouped by province) ───────────────────────────────
// // // // // // //   const BranchNameSelect = ({ isEdit = false }: { isEdit?: boolean }) => (
// // // // // // //     isEdit ? (
// // // // // // //       <Input
// // // // // // //         value={formData.branchName}
// // // // // // //         onChange={e => setFormData(f => ({ ...f, branchName: e.target.value }))}
// // // // // // //       />
// // // // // // //     ) : (
// // // // // // //       <Select value={formData.branchName} onValueChange={handleBranchNameChange}>
// // // // // // //         <SelectTrigger><SelectValue placeholder="Choose a branch…" /></SelectTrigger>
// // // // // // //         <SelectContent className="max-h-72">
// // // // // // //           {PROVINCE_ORDER.map(province => {
// // // // // // //             const branchesInProvince = BRANCHES_BY_PROVINCE[province];
// // // // // // //             if (!branchesInProvince?.length) return null;
// // // // // // //             return (
// // // // // // //               <React.Fragment key={province}>
// // // // // // //                 <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/60 flex items-center gap-1.5 sticky top-0 z-10">
// // // // // // //                   <span>{PROVINCE_ICONS[province]}</span>
// // // // // // //                   <span>{province}</span>
// // // // // // //                 </div>
// // // // // // //                 {branchesInProvince.map(branch => (
// // // // // // //                   <SelectItem key={branch.name} value={branch.name} className="pl-6">
// // // // // // //                     <span className="flex items-center gap-2">
// // // // // // //                       {branch.name}
// // // // // // //                       <BranchCodeBadge code={branch.code} />
// // // // // // //                     </span>
// // // // // // //                   </SelectItem>
// // // // // // //                 ))}
// // // // // // //               </React.Fragment>
// // // // // // //             );
// // // // // // //           })}
// // // // // // //         </SelectContent>
// // // // // // //       </Select>
// // // // // // //     )
// // // // // // //   );

// // // // // // //   // ─── Shared Form Fields ─────────────────────────────────────────────────────
// // // // // // //   const BranchFormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
// // // // // // //     <div className="space-y-4">
// // // // // // //       <div className="space-y-1.5">
// // // // // // //         <Label>{isEdit ? "Branch Name" : "Select RITCO Branch *"}</Label>
// // // // // // //         <BranchNameSelect isEdit={isEdit} />
// // // // // // //       </div>

// // // // // // //       {formData.branchName && (
// // // // // // //         <div className="space-y-1.5">
// // // // // // //           <Label>Branch Code</Label>
// // // // // // //           <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-input bg-muted/40">
// // // // // // //             <Hash className="w-4 h-4 text-teal-500 shrink-0" />
// // // // // // //             <BranchCodeBadge code={getBranchCode(formData.branchName)} />
// // // // // // //             <span className="text-xs text-muted-foreground ml-1">(auto-assigned)</span>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       )}

// // // // // // //       <div className="space-y-1.5">
// // // // // // //         <Label>Province / Location {!isEdit && "(auto-filled)"}</Label>
// // // // // // //         <Input
// // // // // // //           value={formData.location}
// // // // // // //           readOnly={!isEdit}
// // // // // // //           onChange={e => setFormData(f => ({ ...f, location: e.target.value }))}
// // // // // // //           className={!isEdit ? "bg-muted text-muted-foreground" : ""}
// // // // // // //           placeholder="Province"
// // // // // // //         />
// // // // // // //       </div>

// // // // // // //       <div className="space-y-1.5">
// // // // // // //         <Label className="flex items-center gap-1.5">
// // // // // // //           <UserCheck className="w-4 h-4 text-primary" />
// // // // // // //           Branch Manager
// // // // // // //         </Label>
// // // // // // //         <ManagerPicker
// // // // // // //           employees={employees}
// // // // // // //           selectedId={formData.managerId}
// // // // // // //           selectedName={formData.manager}
// // // // // // //           onSelect={handleManagerSelect}
// // // // // // //         />
// // // // // // //         <p className="text-xs text-muted-foreground">
// // // // // // //           Choose from registered employees. A notification email will be sent on save.
// // // // // // //         </p>
// // // // // // //       </div>

// // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // //         <div className="space-y-1.5">
// // // // // // //           <Label>Phone</Label>
// // // // // // //           <Input
// // // // // // //             placeholder="+250…"
// // // // // // //             value={formData.phone}
// // // // // // //             onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))}
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //         <div className="space-y-1.5">
// // // // // // //           <Label>Email</Label>
// // // // // // //           <Input
// // // // // // //             type="email"
// // // // // // //             placeholder="branch@ritco.rw"
// // // // // // //             value={formData.email}
// // // // // // //             onChange={e => setFormData(f => ({ ...f, email: e.target.value }))}
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       <div className="space-y-1.5">
// // // // // // //         <Label>Status</Label>
// // // // // // //         <Select value={formData.status} onValueChange={val => setFormData(f => ({ ...f, status: val }))}>
// // // // // // //           <SelectTrigger><SelectValue /></SelectTrigger>
// // // // // // //           <SelectContent>
// // // // // // //             <SelectItem value="Active">Active</SelectItem>
// // // // // // //             <SelectItem value="Inactive">Inactive</SelectItem>
// // // // // // //           </SelectContent>
// // // // // // //         </Select>
// // // // // // //       </div>

// // // // // // //       <div className="space-y-1.5">
// // // // // // //         <Label>Notes / Reports</Label>
// // // // // // //         <Textarea
// // // // // // //           placeholder="Any additional notes…"
// // // // // // //           rows={2}
// // // // // // //           value={formData.reportsOrNotes}
// // // // // // //           onChange={e => setFormData(f => ({ ...f, reportsOrNotes: e.target.value }))}
// // // // // // //         />
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );

// // // // // // //   // ─── Loading State ──────────────────────────────────────────────────────────
// // // // // // //   if (loading) {
// // // // // // //     return (
// // // // // // //       <div className="flex items-center justify-center h-96">
// // // // // // //         <div className="text-center space-y-3">
// // // // // // //           <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto" />
// // // // // // //           <p className="text-muted-foreground text-sm">Loading branches…</p>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     );
// // // // // // //   }

// // // // // // //   // ─── Render ─────────────────────────────────────────────────────────────────
// // // // // // //   return (
// // // // // // //     <div className="space-y-6 p-1 animate-fade-in">

// // // // // // //       {/* Header */}
// // // // // // //       <div className="flex items-center justify-between flex-wrap gap-3">
// // // // // // //         <div>
// // // // // // //           <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
// // // // // // //             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
// // // // // // //               <Building2 className="w-4 h-4 text-white" />
// // // // // // //             </div>
// // // // // // //             Branches
// // // // // // //           </h1>
// // // // // // //           <p className="text-muted-foreground mt-1 text-sm">Manage RITCO branches across Rwanda</p>
// // // // // // //         </div>

// // // // // // //         <div className="flex gap-2">
// // // // // // //           {canAdmin && (
// // // // // // //             <Button 
// // // // // // //               variant="outline" 
// // // // // // //               size="sm" 
// // // // // // //               onClick={initializeBranches}
// // // // // // //               disabled={initializing}
// // // // // // //             >
// // // // // // //               <RefreshCw className={`w-4 h-4 mr-2 ${initializing ? "animate-spin" : ""}`} />
// // // // // // //               {initializing ? "Initializing..." : "Initialize Branches"}
// // // // // // //             </Button>
// // // // // // //           )}
          
// // // // // // //           {canAdmin && (
// // // // // // //             <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
// // // // // // //               <DialogTrigger asChild>
// // // // // // //                 <Button className="shadow-lg shadow-teal-500/20 bg-teal-600 hover:bg-teal-500">
// // // // // // //                   <Plus className="w-4 h-4 mr-2" />Add Branch
// // // // // // //                 </Button>
// // // // // // //               </DialogTrigger>
// // // // // // //               <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // // // // // //                 <DialogHeader><DialogTitle>Create New Branch</DialogTitle></DialogHeader>
// // // // // // //                 <form onSubmit={handleCreate} className="space-y-4 pt-2">
// // // // // // //                   <BranchFormFields />
// // // // // // //                   <Button type="submit" disabled={processing || !formData.branchName} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // // // //                     {processing ? "Creating…" : "Create Branch"}
// // // // // // //                   </Button>
// // // // // // //                 </form>
// // // // // // //               </DialogContent>
// // // // // // //             </Dialog>
// // // // // // //           )}
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       {/* Stats Cards */}
// // // // // // //       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
// // // // // // //         {[
// // // // // // //           { title: "Total Branches",  value: branches.length, icon: <Building2 className="w-5 h-5" />,    color: "from-teal-500 to-cyan-600" },
// // // // // // //           { title: "Active Branches", value: activeBranches,  icon: <CheckCircle2 className="w-5 h-5" />, color: "from-emerald-500 to-teal-500" },
// // // // // // //           { title: "Total Employees", value: totalEmployees,  icon: <Users className="w-5 h-5" />,        color: "from-blue-500 to-blue-600" },
// // // // // // //           { title: "Total Vehicles",  value: totalVehicles,   icon: <Car className="w-5 h-5" />,          color: "from-amber-500 to-orange-500" },
// // // // // // //         ].map(s => (
// // // // // // //           <div key={s.title} className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm">
// // // // // // //             <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.color} opacity-10 rounded-bl-[50px]`} />
// // // // // // //             <div className="flex items-center gap-3">
// // // // // // //               <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white shadow-sm`}>
// // // // // // //                 {s.icon}
// // // // // // //               </div>
// // // // // // //               <div>
// // // // // // //                 <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</p>
// // // // // // //                 <p className="text-2xl font-black text-foreground">{s.value}</p>
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         ))}
// // // // // // //       </div>

// // // // // // //       {/* Search */}
// // // // // // //       <div className="flex gap-2">
// // // // // // //         <div className="relative flex-1">
// // // // // // //           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// // // // // // //           <Input
// // // // // // //             placeholder="Search by name, location, manager, or branch code…"
// // // // // // //             value={searchTerm}
// // // // // // //             onChange={e => setSearchTerm(e.target.value)}
// // // // // // //             className="pl-9"
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //         {searchTerm && (
// // // // // // //           <Button variant="outline" onClick={() => setSearchTerm("")} className="px-3">
// // // // // // //             <X className="w-4 h-4" />
// // // // // // //           </Button>
// // // // // // //         )}
// // // // // // //       </div>

// // // // // // //       {/* Branch Cards */}
// // // // // // //       {filtered.length > 0 ? (
// // // // // // //         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // // // //           {filtered.map(branch => (
// // // // // // //             <Card key={branch.branchId} className="border-border/40 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 bg-white dark:bg-slate-900">
// // // // // // //               <CardHeader className="pb-3">
// // // // // // //                 <div className="flex items-start justify-between">
// // // // // // //                   <div className="space-y-1 flex-1">
// // // // // // //                     <div className="flex items-center gap-2 flex-wrap">
// // // // // // //                       <CardTitle className="text-lg font-black">{branch.branchName}</CardTitle>
// // // // // // //                       <BranchCodeBadge code={branch.branchCode || getBranchCode(branch.branchName || "")} />
// // // // // // //                     </div>
// // // // // // //                     <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
// // // // // // //                       <MapPin className="w-3.5 h-3.5 shrink-0" />
// // // // // // //                       {branch.location || "Location not set"}
// // // // // // //                     </div>
// // // // // // //                     {branch.manager && (
// // // // // // //                       <div className="flex items-center gap-2 mt-1">
// // // // // // //                         {(() => {
// // // // // // //                           const mgr = employees.find(
// // // // // // //                             e => `${e.firstName} ${e.lastName}` === branch.manager
// // // // // // //                           );
// // // // // // //                           return mgr ? (
// // // // // // //                             <EmployeeAvatar
// // // // // // //                               profilePicture={mgr.profilePicture}
// // // // // // //                               firstName={mgr.firstName}
// // // // // // //                               lastName={mgr.lastName}
// // // // // // //                               className="w-5 h-5"
// // // // // // //                             />
// // // // // // //                           ) : null;
// // // // // // //                         })()}
// // // // // // //                         <p className="text-xs text-muted-foreground">
// // // // // // //                           Manager: <span className="font-semibold text-foreground">{branch.manager}</span>
// // // // // // //                         </p>
// // // // // // //                       </div>
// // // // // // //                     )}
// // // // // // //                   </div>
// // // // // // //                   <StatusBadge status={branch.status} />
// // // // // // //                 </div>
// // // // // // //               </CardHeader>
// // // // // // //               <CardContent>
// // // // // // //                 <div className="grid grid-cols-2 gap-3 mb-4">
// // // // // // //                   <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // // // // // //                     <div className="flex items-center gap-2 mb-1">
// // // // // // //                       <Users className="w-4 h-4 text-blue-500" />
// // // // // // //                       <span className="text-xs text-muted-foreground">Employees</span>
// // // // // // //                     </div>
// // // // // // //                     <p className="text-2xl font-black">{branch.totalEmployees || 0}</p>
// // // // // // //                   </div>
// // // // // // //                   <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // // // // // //                     <div className="flex items-center gap-2 mb-1">
// // // // // // //                       <Car className="w-4 h-4 text-teal-500" />
// // // // // // //                       <span className="text-xs text-muted-foreground">Vehicles</span>
// // // // // // //                     </div>
// // // // // // //                     <p className="text-2xl font-black">{branch.totalVehicles || 0}</p>
// // // // // // //                   </div>
// // // // // // //                 </div>
                
// // // // // // //                 {branch.phone && (
// // // // // // //                   <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
// // // // // // //                     <Phone className="w-3 h-3" />{branch.phone}
// // // // // // //                   </div>
// // // // // // //                 )}
// // // // // // //                 {branch.email && (
// // // // // // //                   <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
// // // // // // //                     <Mail className="w-3 h-3" />{branch.email}
// // // // // // //                   </div>
// // // // // // //                 )}
                
// // // // // // //                 <div className="flex gap-2">
// // // // // // //                   <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewDetails(branch)}>
// // // // // // //                     <Eye className="w-4 h-4 mr-1" />Details
// // // // // // //                   </Button>
// // // // // // //                   {canAdmin && (
// // // // // // //                     <>
// // // // // // //                       <Button variant="outline" size="sm" title="Manage employees" onClick={() => openManageEmployees(branch)}>
// // // // // // //                         <Users className="w-4 h-4" />
// // // // // // //                       </Button>
// // // // // // //                       <Button variant="outline" size="sm" title="Manage vehicles" onClick={() => openManageVehicles(branch)}>
// // // // // // //                         <Car className="w-4 h-4" />
// // // // // // //                       </Button>
// // // // // // //                       <Button variant="outline" size="sm" title="Edit" onClick={() => openEdit(branch)}>
// // // // // // //                         <Edit className="w-4 h-4" />
// // // // // // //                       </Button>
// // // // // // //                       <Button
// // // // // // //                         variant="outline" size="sm" title="Delete" disabled={processing}
// // // // // // //                         onClick={() => handleDelete(branch.branchId, branch.branchName || "")}
// // // // // // //                       >
// // // // // // //                         <Trash2 className="w-4 h-4 text-red-500" />
// // // // // // //                       </Button>
// // // // // // //                     </>
// // // // // // //                   )}
// // // // // // //                 </div>
// // // // // // //               </CardContent>
// // // // // // //             </Card>
// // // // // // //           ))}
// // // // // // //         </div>
// // // // // // //       ) : (
// // // // // // //         <div className="text-center py-16">
// // // // // // //           <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
// // // // // // //             <Building2 className="w-10 h-10 text-muted-foreground" />
// // // // // // //           </div>
// // // // // // //           <h3 className="text-lg font-semibold mb-2">
// // // // // // //             {searchTerm ? "No branches match your search" : "No branches found"}
// // // // // // //           </h3>
// // // // // // //           <p className="text-muted-foreground mb-6">
// // // // // // //             {searchTerm 
// // // // // // //               ? "Try a different search term" 
// // // // // // //               : "Click 'Initialize Branches' to create all RITCO branches"}
// // // // // // //           </p>
// // // // // // //           {!searchTerm && canAdmin && (
// // // // // // //             <Button onClick={initializeBranches} disabled={initializing} className="bg-teal-600 hover:bg-teal-500">
// // // // // // //               <RefreshCw className={`w-4 h-4 mr-2 ${initializing ? "animate-spin" : ""}`} />
// // // // // // //               {initializing ? "Initializing..." : "Initialize All RITCO Branches"}
// // // // // // //             </Button>
// // // // // // //           )}
// // // // // // //         </div>
// // // // // // //       )}

// // // // // // //       {/* Edit Dialog */}
// // // // // // //       {canAdmin && (
// // // // // // //         <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
// // // // // // //           <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // // // // // //             <DialogHeader>
// // // // // // //               <DialogTitle className="flex items-center gap-2">
// // // // // // //                 Edit Branch — {selectedBranch?.branchName}
// // // // // // //                 {selectedBranch && (
// // // // // // //                   <BranchCodeBadge code={selectedBranch.branchCode || getBranchCode(selectedBranch.branchName || "")} />
// // // // // // //                 )}
// // // // // // //               </DialogTitle>
// // // // // // //             </DialogHeader>
// // // // // // //             <form onSubmit={handleEdit} className="space-y-4 pt-2">
// // // // // // //               <BranchFormFields isEdit />
// // // // // // //               <Button type="submit" disabled={processing} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // // // //                 {processing ? "Saving…" : "Save Changes"}
// // // // // // //               </Button>
// // // // // // //             </form>
// // // // // // //           </DialogContent>
// // // // // // //         </Dialog>
// // // // // // //       )}

// // // // // // //       {/* Details Dialog */}
// // // // // // //       <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
// // // // // // //         <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
// // // // // // //           <DialogHeader>
// // // // // // //             <DialogTitle className="flex items-center gap-2">
// // // // // // //               {selectedBranch?.branchName}
// // // // // // //               {selectedBranch && (
// // // // // // //                 <BranchCodeBadge code={selectedBranch.branchCode || getBranchCode(selectedBranch.branchName || "")} />
// // // // // // //               )}
// // // // // // //               <span className="text-muted-foreground font-normal">— Details</span>
// // // // // // //             </DialogTitle>
// // // // // // //           </DialogHeader>
// // // // // // //           {selectedBranch && (
// // // // // // //             <div className="space-y-5">
// // // // // // //               <div className="grid grid-cols-2 gap-3">
// // // // // // //                 <div className="p-3 rounded-xl bg-muted/40">
// // // // // // //                   <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
// // // // // // //                     <Users className="w-4 h-4" /><span className="text-xs">Employees</span>
// // // // // // //                   </div>
// // // // // // //                   <p className="text-2xl font-black">{selectedBranch.totalEmployees || 0}</p>
// // // // // // //                 </div>
// // // // // // //                 <div className="p-3 rounded-xl bg-muted/40">
// // // // // // //                   <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
// // // // // // //                     <Car className="w-4 h-4" /><span className="text-xs">Vehicles</span>
// // // // // // //                   </div>
// // // // // // //                   <p className="text-2xl font-black">{selectedBranch.totalVehicles || 0}</p>
// // // // // // //                 </div>
// // // // // // //               </div>

// // // // // // //               {selectedBranch.manager && (() => {
// // // // // // //                 const mgr = employees.find(
// // // // // // //                   e => `${e.firstName} ${e.lastName}` === selectedBranch.manager
// // // // // // //                 );
// // // // // // //                 return (
// // // // // // //                   <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border/30">
// // // // // // //                     {mgr ? (
// // // // // // //                       <EmployeeAvatar
// // // // // // //                         profilePicture={mgr.profilePicture}
// // // // // // //                         firstName={mgr.firstName}
// // // // // // //                         lastName={mgr.lastName}
// // // // // // //                         className="w-10 h-10"
// // // // // // //                       />
// // // // // // //                     ) : (
// // // // // // //                       <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
// // // // // // //                         <UserCheck className="w-5 h-5 text-muted-foreground" />
// // // // // // //                       </div>
// // // // // // //                     )}
// // // // // // //                     <div>
// // // // // // //                       <p className="text-xs text-muted-foreground mb-0.5">Branch Manager</p>
// // // // // // //                       <p className="font-semibold text-sm">{selectedBranch.manager}</p>
// // // // // // //                       {mgr?.jobTitle && <p className="text-xs text-muted-foreground">{mgr.jobTitle}</p>}
// // // // // // //                     </div>
// // // // // // //                   </div>
// // // // // // //                 );
// // // // // // //               })()}

// // // // // // //               <div className="grid grid-cols-2 gap-4 text-sm">
// // // // // // //                 {[
// // // // // // //                   ["Branch Code", selectedBranch.branchCode || getBranchCode(selectedBranch.branchName || "")],
// // // // // // //                   ["Location",    selectedBranch.location],
// // // // // // //                   ["Phone",       selectedBranch.phone],
// // // // // // //                   ["Email",       selectedBranch.email],
// // // // // // //                   ["Status",      selectedBranch.status],
// // // // // // //                   ["Notes",       (selectedBranch as any).reportsOrNotes],
// // // // // // //                 ].filter(([, v]) => v && v !== "null").map(([label, value]) => (
// // // // // // //                   <div key={label}>
// // // // // // //                     <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
// // // // // // //                     {label === "Branch Code" ? (
// // // // // // //                       <BranchCodeBadge code={value!} />
// // // // // // //                     ) : (
// // // // // // //                       <p className="font-semibold">{value}</p>
// // // // // // //                     )}
// // // // // // //                   </div>
// // // // // // //                 ))}
// // // // // // //               </div>

// // // // // // //               <Tabs defaultValue="employees">
// // // // // // //                 <TabsList className="w-full">
// // // // // // //                   <TabsTrigger value="employees" className="flex-1">
// // // // // // //                     Employees ({selectedBranch.employees?.length || 0})
// // // // // // //                   </TabsTrigger>
// // // // // // //                   <TabsTrigger value="vehicles" className="flex-1">
// // // // // // //                     Vehicles ({selectedBranch.vehicles?.length || 0})
// // // // // // //                   </TabsTrigger>
// // // // // // //                 </TabsList>
// // // // // // //                 <TabsContent value="employees" className="mt-3 space-y-2">
// // // // // // //                   {(selectedBranch.employees?.length || 0) > 0 ? (
// // // // // // //                     selectedBranch.employees!.map(emp => (
// // // // // // //                       <div key={emp.employeeId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40 border border-border/30">
// // // // // // //                         <div className="flex items-center gap-3">
// // // // // // //                           <EmployeeAvatar
// // // // // // //                             profilePicture={emp.profilePicture}
// // // // // // //                             firstName={emp.firstName}
// // // // // // //                             lastName={emp.lastName}
// // // // // // //                             className="w-8 h-8"
// // // // // // //                           />
// // // // // // //                           <div>
// // // // // // //                             <p className="text-sm font-semibold">{emp.firstName} {emp.lastName}</p>
// // // // // // //                             <p className="text-xs text-muted-foreground">{emp.jobTitle}{emp.department ? ` · ${emp.department}` : ""}</p>
// // // // // // //                           </div>
// // // // // // //                         </div>
// // // // // // //                         <Badge variant="outline" className="text-xs">{emp.status || "Active"}</Badge>
// // // // // // //                       </div>
// // // // // // //                     ))
// // // // // // //                   ) : (
// // // // // // //                     <p className="text-sm text-muted-foreground text-center py-4">No employees assigned.</p>
// // // // // // //                   )}
// // // // // // //                 </TabsContent>
// // // // // // //                 <TabsContent value="vehicles" className="mt-3 space-y-2">
// // // // // // //                   {(selectedBranch.vehicles?.length || 0) > 0 ? (
// // // // // // //                     selectedBranch.vehicles!.map(v => (
// // // // // // //                       <div key={v.vehicleId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40 border border-border/30">
// // // // // // //                         <div>
// // // // // // //                           <p className="text-sm font-semibold">{v.registrationNumber}</p>
// // // // // // //                           <p className="text-xs text-muted-foreground">{v.makeModel}{v.driverName ? ` · ${v.driverName}` : ""}</p>
// // // // // // //                         </div>
// // // // // // //                         <Badge variant="outline" className="text-xs">{v.status || "Active"}</Badge>
// // // // // // //                       </div>
// // // // // // //                     ))
// // // // // // //                   ) : (
// // // // // // //                     <p className="text-sm text-muted-foreground text-center py-4">No vehicles assigned.</p>
// // // // // // //                   )}
// // // // // // //                 </TabsContent>
// // // // // // //               </Tabs>
// // // // // // //               <Button onClick={() => setShowDetailsDialog(false)} className="w-full bg-teal-600 hover:bg-teal-500">Close</Button>
// // // // // // //             </div>
// // // // // // //           )}
// // // // // // //         </DialogContent>
// // // // // // //       </Dialog>

// // // // // // //       {/* Manage Employees Dialog */}
// // // // // // //       {canAdmin && (
// // // // // // //         <Dialog open={showEmpDialog} onOpenChange={setShowEmpDialog}>
// // // // // // //           <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
// // // // // // //             <DialogHeader>
// // // // // // //               <DialogTitle className="flex items-center gap-2">
// // // // // // //                 Manage Employees — {selectedBranch?.branchName}
// // // // // // //               </DialogTitle>
// // // // // // //             </DialogHeader>
// // // // // // //             {selectedBranch && (
// // // // // // //               <div className="space-y-5">
// // // // // // //                 <div>
// // // // // // //                   <p className="text-sm font-semibold mb-2">Assigned ({selectedBranch.employees?.length || 0})</p>
// // // // // // //                   {(selectedBranch.employees?.length || 0) > 0 ? (
// // // // // // //                     <div className="space-y-2">
// // // // // // //                       {selectedBranch.employees!.map(emp => (
// // // // // // //                         <div key={emp.employeeId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40">
// // // // // // //                           <div className="flex items-center gap-3">
// // // // // // //                             <EmployeeAvatar
// // // // // // //                               profilePicture={emp.profilePicture}
// // // // // // //                               firstName={emp.firstName}
// // // // // // //                               lastName={emp.lastName}
// // // // // // //                               className="w-8 h-8"
// // // // // // //                             />
// // // // // // //                             <div>
// // // // // // //                               <p className="text-sm font-semibold">{emp.firstName} {emp.lastName}</p>
// // // // // // //                               <p className="text-xs text-muted-foreground">{emp.jobTitle}</p>
// // // // // // //                             </div>
// // // // // // //                           </div>
// // // // // // //                           <Button size="sm" variant="destructive" disabled={processing} onClick={() => handleUnassignEmployee(emp.employeeId)}>
// // // // // // //                             <X className="w-3 h-3 mr-1" />Remove
// // // // // // //                           </Button>
// // // // // // //                         </div>
// // // // // // //                       ))}
// // // // // // //                     </div>
// // // // // // //                   ) : (
// // // // // // //                     <p className="text-sm text-muted-foreground py-2">No employees assigned.</p>
// // // // // // //                   )}
// // // // // // //                 </div>
// // // // // // //                 <div>
// // // // // // //                   <p className="text-sm font-semibold mb-2">Available ({availableEmployees.length})</p>
// // // // // // //                   {availableEmployees.length > 0 ? (
// // // // // // //                     <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
// // // // // // //                       {availableEmployees.map(emp => (
// // // // // // //                         <div key={emp.employeeId} className="flex items-center justify-between p-2.5 rounded-lg border border-border/40">
// // // // // // //                           <div className="flex items-center gap-3">
// // // // // // //                             <EmployeeAvatar
// // // // // // //                               profilePicture={emp.profilePicture}
// // // // // // //                               firstName={emp.firstName}
// // // // // // //                               lastName={emp.lastName}
// // // // // // //                               className="w-8 h-8"
// // // // // // //                             />
// // // // // // //                             <div>
// // // // // // //                               <p className="text-sm font-semibold">{emp.firstName} {emp.lastName}</p>
// // // // // // //                               <p className="text-xs text-muted-foreground">{emp.jobTitle}</p>
// // // // // // //                             </div>
// // // // // // //                           </div>
// // // // // // //                           <Button size="sm" disabled={processing} onClick={() => handleAssignEmployee(emp.employeeId)} className="bg-teal-600 hover:bg-teal-500">
// // // // // // //                             <Plus className="w-3 h-3 mr-1" />Assign
// // // // // // //                           </Button>
// // // // // // //                         </div>
// // // // // // //                       ))}
// // // // // // //                     </div>
// // // // // // //                   ) : (
// // // // // // //                     <p className="text-sm text-muted-foreground py-2">All employees are already assigned.</p>
// // // // // // //                   )}
// // // // // // //                 </div>
// // // // // // //                 <Button onClick={() => setShowEmpDialog(false)} className="w-full">Done</Button>
// // // // // // //               </div>
// // // // // // //             )}
// // // // // // //           </DialogContent>
// // // // // // //         </Dialog>
// // // // // // //       )}

// // // // // // //       {/* Manage Vehicles Dialog */}
// // // // // // //       {canAdmin && (
// // // // // // //         <Dialog open={showVehDialog} onOpenChange={setShowVehDialog}>
// // // // // // //           <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
// // // // // // //             <DialogHeader>
// // // // // // //               <DialogTitle className="flex items-center gap-2">
// // // // // // //                 Manage Vehicles — {selectedBranch?.branchName}
// // // // // // //               </DialogTitle>
// // // // // // //             </DialogHeader>
// // // // // // //             {selectedBranch && (
// // // // // // //               <div className="space-y-5">
// // // // // // //                 <div>
// // // // // // //                   <p className="text-sm font-semibold mb-2">Assigned ({selectedBranch.vehicles?.length || 0})</p>
// // // // // // //                   {(selectedBranch.vehicles?.length || 0) > 0 ? (
// // // // // // //                     <div className="space-y-2">
// // // // // // //                       {selectedBranch.vehicles!.map(v => (
// // // // // // //                         <div key={v.vehicleId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40">
// // // // // // //                           <div>
// // // // // // //                             <p className="text-sm font-semibold">{v.registrationNumber}</p>
// // // // // // //                             <p className="text-xs text-muted-foreground">{v.makeModel}</p>
// // // // // // //                           </div>
// // // // // // //                           <Button size="sm" variant="destructive" disabled={processing} onClick={() => handleUnassignVehicle(v.vehicleId)}>
// // // // // // //                             <X className="w-3 h-3 mr-1" />Remove
// // // // // // //                           </Button>
// // // // // // //                         </div>
// // // // // // //                       ))}
// // // // // // //                     </div>
// // // // // // //                   ) : (
// // // // // // //                     <p className="text-sm text-muted-foreground py-2">No vehicles assigned.</p>
// // // // // // //                   )}
// // // // // // //                 </div>
// // // // // // //                 <div>
// // // // // // //                   <p className="text-sm font-semibold mb-2">Available ({availableVehicles.length})</p>
// // // // // // //                   {availableVehicles.length > 0 ? (
// // // // // // //                     <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
// // // // // // //                       {availableVehicles.map(v => (
// // // // // // //                         <div key={v.vehicleId} className="flex items-center justify-between p-2.5 rounded-lg border border-border/40">
// // // // // // //                           <div>
// // // // // // //                             <p className="text-sm font-semibold">{v.registrationNumber}</p>
// // // // // // //                             <p className="text-xs text-muted-foreground">{v.makeModel}</p>
// // // // // // //                           </div>
// // // // // // //                           <Button size="sm" disabled={processing} onClick={() => handleAssignVehicle(v.vehicleId)} className="bg-teal-600 hover:bg-teal-500">
// // // // // // //                             <Plus className="w-3 h-3 mr-1" />Assign
// // // // // // //                           </Button>
// // // // // // //                         </div>
// // // // // // //                       ))}
// // // // // // //                     </div>
// // // // // // //                   ) : (
// // // // // // //                     <p className="text-sm text-muted-foreground py-2">All vehicles are already assigned.</p>
// // // // // // //                   )}
// // // // // // //                 </div>
// // // // // // //                 <Button onClick={() => setShowVehDialog(false)} className="w-full">Done</Button>
// // // // // // //               </div>
// // // // // // //             )}
// // // // // // //           </DialogContent>
// // // // // // //         </Dialog>
// // // // // // //       )}

// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default Branches;



// // // // // // // src/pages/Branches.tsx
// // // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // // // // import { Button } from "@/components/ui/button";
// // // // // // import { Badge } from "@/components/ui/badge";
// // // // // // import { Input } from "@/components/ui/input";
// // // // // // import { Label } from "@/components/ui/label";
// // // // // // import { Textarea } from "@/components/ui/textarea";
// // // // // // import {
// // // // // //   Building2, Users, Car, MapPin, Plus, Eye, Trash2,
// // // // // //   X, Phone, Mail, Edit, CheckCircle2, XCircle, UserCheck,
// // // // // //   Search, Hash, RefreshCw,
// // // // // // } from "lucide-react";
// // // // // // import {
// // // // // //   Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
// // // // // // } from "@/components/ui/dialog";
// // // // // // import {
// // // // // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // // // // } from "@/components/ui/select";
// // // // // // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // // // // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // // // // import branchService, {
// // // // // //   Branch, BranchWithDetails, EmployeeDTO, VehicleDTO,
// // // // // // } from "@/services/branchService";
// // // // // // import employeeService, { Employee } from "@/services/employeeService";
// // // // // // import { useAuth } from "@/contexts/AuthContext";
// // // // // // import { useToast } from "@/hooks/use-toast";

// // // // // // // ─── All RITCO Branches with Codes and Locations ──────────────────────────────
// // // // // // const RITCO_BRANCHES_DATA = [
// // // // // //   { name: "Nyabugogo Bus Park", code: "KGL-001", province: "Kigali City" },
// // // // // //   { name: "Nyamirambo",         code: "KGL-002", province: "Kigali City" },
// // // // // //   { name: "Nyanza–Kicukiro",    code: "KGL-003", province: "Kigali City" },
// // // // // //   { name: "Musanze",            code: "NOR-001", province: "Northern Province" },
// // // // // //   { name: "Gicumbi",            code: "NOR-002", province: "Northern Province" },
// // // // // //   { name: "Base",               code: "NOR-003", province: "Northern Province" },
// // // // // //   { name: "Mukamira",           code: "NOR-004", province: "Northern Province" },
// // // // // //   { name: "Rubavu",             code: "WST-001", province: "Western Province" },
// // // // // //   { name: "Karongi",            code: "WST-002", province: "Western Province" },
// // // // // //   { name: "Ngororero",          code: "WST-003", province: "Western Province" },
// // // // // //   { name: "Rusizi",             code: "WST-004", province: "Western Province" },
// // // // // //   { name: "Nyamasheke",         code: "WST-005", province: "Western Province" },
// // // // // //   { name: "Muhanga",            code: "STH-001", province: "Southern Province" },
// // // // // //   { name: "Ruhango",            code: "STH-002", province: "Southern Province" },
// // // // // //   { name: "Nyanza",             code: "STH-003", province: "Southern Province" },
// // // // // //   { name: "Huye",               code: "STH-004", province: "Southern Province" },
// // // // // //   { name: "Nyamagabe",          code: "STH-005", province: "Southern Province" },
// // // // // //   { name: "Kamembe",            code: "STH-006", province: "Southern Province" },
// // // // // //   { name: "Rwamagana",          code: "EST-001", province: "Eastern Province" },
// // // // // //   { name: "Kayonza",            code: "EST-002", province: "Eastern Province" },
// // // // // //   { name: "Kagitumba",          code: "EST-003", province: "Eastern Province" },
// // // // // //   { name: "Nyagatare",          code: "EST-004", province: "Eastern Province" },
// // // // // //   { name: "Rusumo",             code: "EST-005", province: "Eastern Province" },
// // // // // // ];

// // // // // // const PROVINCE_ICONS: Record<string, string> = {
// // // // // //   "Kigali City":       "🏙️",
// // // // // //   "Northern Province": "🌄",
// // // // // //   "Western Province":  "🌊",
// // // // // //   "Southern Province": "🌾",
// // // // // //   "Eastern Province":  "🌅",
// // // // // // };

// // // // // // const PROVINCE_ORDER = [
// // // // // //   "Kigali City",
// // // // // //   "Northern Province",
// // // // // //   "Western Province",
// // // // // //   "Southern Province",
// // // // // //   "Eastern Province",
// // // // // // ];

// // // // // // // Group branches by province
// // // // // // const BRANCHES_BY_PROVINCE: Record<string, typeof RITCO_BRANCHES_DATA> = {};
// // // // // // RITCO_BRANCHES_DATA.forEach(branch => {
// // // // // //   if (!BRANCHES_BY_PROVINCE[branch.province]) {
// // // // // //     BRANCHES_BY_PROVINCE[branch.province] = [];
// // // // // //   }
// // // // // //   BRANCHES_BY_PROVINCE[branch.province].push(branch);
// // // // // // });

// // // // // // // Helper functions
// // // // // // const getProvince = (branchName: string): string => {
// // // // // //   const found = RITCO_BRANCHES_DATA.find(b => b.name === branchName);
// // // // // //   return found?.province || "Other";
// // // // // // };

// // // // // // const getBranchCode = (branchName: string): string => {
// // // // // //   const found = RITCO_BRANCHES_DATA.find(b => b.name === branchName);
// // // // // //   return found?.code || "";
// // // // // // };

// // // // // // // ─── Branch Code Badge ────────────────────────────────────────────────────────
// // // // // // const BranchCodeBadge = ({ code }: { code: string }) => (
// // // // // //   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 text-xs font-mono font-semibold tracking-wide">
// // // // // //     <Hash className="w-2.5 h-2.5" />
// // // // // //     {code}
// // // // // //   </span>
// // // // // // );

// // // // // // // ─── Status Badge ─────────────────────────────────────────────────────────────
// // // // // // const StatusBadge = ({ status = "Active" }: { status?: string }) => (
// // // // // //   <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
// // // // // //     status === "Active"
// // // // // //       ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
// // // // // //       : "bg-slate-100 text-slate-600"
// // // // // //   }`}>
// // // // // //     {status === "Active" ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
// // // // // //     {status}
// // // // // //   </span>
// // // // // // );

// // // // // // // ─── Employee Avatar ──────────────────────────────────────────────────────────
// // // // // // const EmployeeAvatar = ({
// // // // // //   profilePicture, firstName, lastName,
// // // // // //   className = "w-8 h-8",
// // // // // // }: {
// // // // // //   profilePicture?: string | null;
// // // // // //   firstName?: string;
// // // // // //   lastName?: string;
// // // // // //   className?: string;
// // // // // // }) => {
// // // // // //   const src = profilePicture
// // // // // //     ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
// // // // // //     : null;
// // // // // //   return (
// // // // // //     <Avatar className={className}>
// // // // // //       {src && <AvatarImage src={src} className="object-cover" />}
// // // // // //       <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-600 text-white text-xs font-semibold">
// // // // // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // // // // //       </AvatarFallback>
// // // // // //     </Avatar>
// // // // // //   );
// // // // // // };

// // // // // // // ─── Manager Picker Dialog ────────────────────────────────────────────────────
// // // // // // interface ManagerPickerProps {
// // // // // //   employees: Employee[];
// // // // // //   selectedId: string;
// // // // // //   selectedName: string;
// // // // // //   onSelect: (id: string, name: string) => void;
// // // // // // }

// // // // // // const ManagerPicker: React.FC<ManagerPickerProps> = ({
// // // // // //   employees, selectedId, selectedName, onSelect,
// // // // // // }) => {
// // // // // //   const [open, setOpen] = useState(false);
// // // // // //   const [query, setQuery] = useState("");

// // // // // //   const filtered = employees.filter(emp => {
// // // // // //     const full = `${emp.firstName} ${emp.lastName} ${emp.jobTitle ?? ""} ${emp.department ?? ""}`.toLowerCase();
// // // // // //     return full.includes(query.toLowerCase());
// // // // // //   });

// // // // // //   const handlePick = (emp: Employee) => {
// // // // // //     onSelect(String(emp.employeeId), `${emp.firstName} ${emp.lastName}`);
// // // // // //     setOpen(false);
// // // // // //     setQuery("");
// // // // // //   };

// // // // // //   const handleClear = (e: React.MouseEvent) => {
// // // // // //     e.stopPropagation();
// // // // // //     onSelect("", "");
// // // // // //   };

// // // // // //   const selected = selectedId
// // // // // //     ? employees.find(e => String(e.employeeId) === selectedId)
// // // // // //     : null;

// // // // // //   return (
// // // // // //     <Dialog open={open} onOpenChange={setOpen}>
// // // // // //       <DialogTrigger asChild>
// // // // // //         <button
// // // // // //           type="button"
// // // // // //           className="w-full flex items-center gap-3 px-3 py-2 rounded-md border border-input bg-background text-sm hover:bg-muted/50 transition-colors text-left"
// // // // // //         >
// // // // // //           {selected ? (
// // // // // //             <>
// // // // // //               <EmployeeAvatar
// // // // // //                 profilePicture={selected.profilePicture}
// // // // // //                 firstName={selected.firstName}
// // // // // //                 lastName={selected.lastName}
// // // // // //                 className="w-7 h-7 shrink-0"
// // // // // //               />
// // // // // //               <div className="flex-1 min-w-0">
// // // // // //                 <p className="font-medium truncate">{selected.firstName} {selected.lastName}</p>
// // // // // //                 {selected.jobTitle && (
// // // // // //                   <p className="text-xs text-muted-foreground truncate">{selected.jobTitle}</p>
// // // // // //                 )}
// // // // // //               </div>
// // // // // //               <span
// // // // // //                 role="button"
// // // // // //                 tabIndex={0}
// // // // // //                 onClick={handleClear}
// // // // // //                 onKeyDown={e => e.key === "Enter" && handleClear(e as unknown as React.MouseEvent)}
// // // // // //                 className="ml-auto text-muted-foreground hover:text-foreground"
// // // // // //               >
// // // // // //                 <X className="w-3.5 h-3.5" />
// // // // // //               </span>
// // // // // //             </>
// // // // // //           ) : (
// // // // // //             <>
// // // // // //               <UserCheck className="w-4 h-4 text-muted-foreground shrink-0" />
// // // // // //               <span className="text-muted-foreground">
// // // // // //                 {selectedName || "Select from existing employees…"}
// // // // // //               </span>
// // // // // //             </>
// // // // // //           )}
// // // // // //         </button>
// // // // // //       </DialogTrigger>

// // // // // //       <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden">
// // // // // //         <DialogHeader className="px-4 pt-4 pb-3 border-b">
// // // // // //           <DialogTitle className="text-sm font-semibold">Select Branch Manager</DialogTitle>
// // // // // //         </DialogHeader>

// // // // // //         <div className="px-3 py-2 border-b">
// // // // // //           <div className="relative">
// // // // // //             <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
// // // // // //             <Input
// // // // // //               autoFocus
// // // // // //               placeholder="Search by name, job title…"
// // // // // //               value={query}
// // // // // //               onChange={e => setQuery(e.target.value)}
// // // // // //               className="pl-8 h-8 text-sm"
// // // // // //             />
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         <div className="max-h-72 overflow-y-auto py-1">
// // // // // //           {filtered.length === 0 ? (
// // // // // //             <p className="text-sm text-muted-foreground text-center py-6">No employees found.</p>
// // // // // //           ) : (
// // // // // //             filtered.map(emp => {
// // // // // //               const isSelected = String(emp.employeeId) === selectedId;
// // // // // //               return (
// // // // // //                 <button
// // // // // //                   key={emp.employeeId}
// // // // // //                   type="button"
// // // // // //                   onClick={() => handlePick(emp)}
// // // // // //                   className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted/60 transition-colors ${
// // // // // //                     isSelected ? "bg-primary/5" : ""
// // // // // //                   }`}
// // // // // //                 >
// // // // // //                   <EmployeeAvatar
// // // // // //                     profilePicture={emp.profilePicture}
// // // // // //                     firstName={emp.firstName}
// // // // // //                     lastName={emp.lastName}
// // // // // //                     className="w-8 h-8 shrink-0"
// // // // // //                   />
// // // // // //                   <div className="flex-1 min-w-0">
// // // // // //                     <p className="text-sm font-medium truncate">
// // // // // //                       {emp.firstName} {emp.lastName}
// // // // // //                     </p>
// // // // // //                     <p className="text-xs text-muted-foreground truncate">
// // // // // //                       {[emp.jobTitle, emp.department, emp.branchName]
// // // // // //                         .filter(Boolean)
// // // // // //                         .join(" · ")}
// // // // // //                     </p>
// // // // // //                   </div>
// // // // // //                   {isSelected && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
// // // // // //                 </button>
// // // // // //               );
// // // // // //             })
// // // // // //           )}
// // // // // //         </div>

// // // // // //         <div className="px-4 py-2.5 border-t bg-muted/30">
// // // // // //           <p className="text-xs text-muted-foreground flex items-center gap-1.5">
// // // // // //             <Mail className="w-3 h-3" />
// // // // // //             A notification email will be sent to the selected manager.
// // // // // //           </p>
// // // // // //         </div>
// // // // // //       </DialogContent>
// // // // // //     </Dialog>
// // // // // //   );
// // // // // // };

// // // // // // // ─── Default Form ─────────────────────────────────────────────────────────────
// // // // // // const emptyForm = {
// // // // // //   branchName: "", location: "", manager: "", managerId: "",
// // // // // //   phone: "", email: "", status: "Active", reportsOrNotes: "",
// // // // // // };

// // // // // // // ─── Main Component ───────────────────────────────────────────────────────────
// // // // // // const Branches = () => {
// // // // // //   const { user } = useAuth();
// // // // // //   const { toast } = useToast();
// // // // // //   const [branches, setBranches] = useState<Branch[]>([]);
// // // // // //   const [employees, setEmployees] = useState<Employee[]>([]);
// // // // // //   const [loading, setLoading] = useState(true);
// // // // // //   const [initializing, setInitializing] = useState(false);
// // // // // //   const [searchTerm, setSearchTerm] = useState("");
// // // // // //   const [showCreateDialog, setShowCreateDialog] = useState(false);
// // // // // //   const [showEditDialog, setShowEditDialog] = useState(false);
// // // // // //   const [showDetailsDialog, setShowDetailsDialog] = useState(false);
// // // // // //   const [showEmpDialog, setShowEmpDialog] = useState(false);
// // // // // //   const [showVehDialog, setShowVehDialog] = useState(false);
// // // // // //   const [selectedBranch, setSelectedBranch] = useState<BranchWithDetails | null>(null);
// // // // // //   const [availableEmployees, setAvailableEmployees] = useState<EmployeeDTO[]>([]);
// // // // // //   const [availableVehicles, setAvailableVehicles] = useState<VehicleDTO[]>([]);
// // // // // //   const [processing, setProcessing] = useState(false);
// // // // // //   const [formData, setFormData] = useState({ ...emptyForm });
// // // // // //   const canAdmin = user?.role === "admin";

// // // // // //   // ─── Data Fetching ──────────────────────────────────────────────────────────
// // // // // //   const fetchBranchesData = useCallback(async () => {
// // // // // //     try {
// // // // // //       setLoading(true);
// // // // // //       console.log("Fetching branches...");
      
// // // // // //       const [branchData, empData] = await Promise.all([
// // // // // //         branchService.getAllBranches(),
// // // // // //         employeeService.getAllEmployees(),
// // // // // //       ]);
      
// // // // // //       console.log("Branches fetched:", branchData.length);
// // // // // //       console.log("Employees fetched:", empData.length);
      
// // // // // //       setBranches(branchData);
// // // // // //       setEmployees(empData);
      
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       console.error("Fetch error:", e);
// // // // // //       toast({ 
// // // // // //         title: "Error", 
// // // // // //         description: e.message || "Failed to load data", 
// // // // // //         variant: "destructive" 
// // // // // //       });
// // // // // //     } finally { 
// // // // // //       setLoading(false); 
// // // // // //     }
// // // // // //   }, [toast]);

// // // // // //   useEffect(() => { 
// // // // // //     fetchBranchesData(); 
// // // // // //   }, [fetchBranchesData]);

// // // // // //   // ─── Form Helpers ───────────────────────────────────────────────────────────
// // // // // //   const handleBranchNameChange = (branchName: string) => {
// // // // // //     setFormData(f => ({ 
// // // // // //       ...f, 
// // // // // //       branchName, 
// // // // // //       location: getProvince(branchName),
// // // // // //     }));
// // // // // //   };

// // // // // //   const handleManagerSelect = (managerId: string, managerName: string) => {
// // // // // //     const emp = employees.find(e => String(e.employeeId) === managerId);
// // // // // //     setFormData(f => ({ ...f, managerId, manager: managerName }));
// // // // // //   };

// // // // // //   // ─── CRUD Handlers ──────────────────────────────────────────────────────────
// // // // // //   const handleCreate = async (e: React.FormEvent) => {
// // // // // //     e.preventDefault();
// // // // // //     if (!formData.branchName) {
// // // // // //       toast({ title: "Required", description: "Select a branch name", variant: "destructive" }); 
// // // // // //       return;
// // // // // //     }
// // // // // //     try {
// // // // // //       setProcessing(true);
// // // // // //       await branchService.createBranch({
// // // // // //         branchName: formData.branchName,
// // // // // //         branchCode: getBranchCode(formData.branchName),
// // // // // //         location: formData.location,
// // // // // //         manager: formData.manager,
// // // // // //         phone: formData.phone,
// // // // // //         email: formData.email,
// // // // // //         status: formData.status,
// // // // // //         reportsOrNotes: formData.reportsOrNotes,
// // // // // //       });
// // // // // //       toast({ title: "Branch created", description: `${formData.branchName} added successfully.` });
// // // // // //       setFormData({ ...emptyForm });
// // // // // //       setShowCreateDialog(false);
// // // // // //       await fetchBranchesData();
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     } finally { setProcessing(false); }
// // // // // //   };

// // // // // //   const openEdit = (branch: Branch) => {
// // // // // //     setFormData({
// // // // // //       branchName: branch.branchName || "", 
// // // // // //       location: branch.location || "",
// // // // // //       manager: branch.manager || "", 
// // // // // //       managerId: "",
// // // // // //       phone: branch.phone || "", 
// // // // // //       email: branch.email || "",
// // // // // //       status: branch.status || "Active",
// // // // // //       reportsOrNotes: (branch as any).reportsOrNotes || "",
// // // // // //     });
// // // // // //     setSelectedBranch(branch as BranchWithDetails);
// // // // // //     setShowEditDialog(true);
// // // // // //   };

// // // // // //   const handleEdit = async (e: React.FormEvent) => {
// // // // // //     e.preventDefault();
// // // // // //     if (!selectedBranch?.branchId) return;
// // // // // //     try {
// // // // // //       setProcessing(true);
// // // // // //       await branchService.updateBranch(selectedBranch.branchId, {
// // // // // //         branchName: formData.branchName,
// // // // // //         branchCode: getBranchCode(formData.branchName) || selectedBranch.branchCode,
// // // // // //         location: formData.location,
// // // // // //         manager: formData.manager,
// // // // // //         phone: formData.phone,
// // // // // //         email: formData.email,
// // // // // //         status: formData.status,
// // // // // //         reportsOrNotes: formData.reportsOrNotes,
// // // // // //       });
// // // // // //       toast({ title: "Branch updated" });
// // // // // //       setShowEditDialog(false);
// // // // // //       await fetchBranchesData();
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     } finally { setProcessing(false); }
// // // // // //   };

// // // // // //   const handleDelete = async (branchId: number | undefined, name: string) => {
// // // // // //     if (!branchId || !window.confirm(`Delete "${name}"? This action cannot be undone.`)) return;
// // // // // //     try {
// // // // // //       setProcessing(true);
// // // // // //       await branchService.deleteBranch(branchId);
// // // // // //       toast({ title: "Deleted", description: `${name} removed successfully.` });
// // // // // //       await fetchBranchesData();
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     } finally { setProcessing(false); }
// // // // // //   };

// // // // // //   const handleViewDetails = async (branch: Branch) => {
// // // // // //     if (!branch.branchId) return;
// // // // // //     try {
// // // // // //       const details = await branchService.getBranchDetails(branch.branchId);
// // // // // //       setSelectedBranch(details);
// // // // // //       setShowDetailsDialog(true);
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     }
// // // // // //   };

// // // // // //   const openManageEmployees = async (branch: Branch) => {
// // // // // //     if (!branch.branchId) return;
// // // // // //     try {
// // // // // //       const [empList, details] = await Promise.all([
// // // // // //         branchService.getAvailableEmployees(),
// // // // // //         branchService.getBranchDetails(branch.branchId),
// // // // // //       ]);
// // // // // //       setAvailableEmployees(empList);
// // // // // //       setSelectedBranch(details);
// // // // // //       setShowEmpDialog(true);
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     }
// // // // // //   };

// // // // // //   const openManageVehicles = async (branch: Branch) => {
// // // // // //     if (!branch.branchId) return;
// // // // // //     try {
// // // // // //       const [vehList, details] = await Promise.all([
// // // // // //         branchService.getAvailableVehicles(),
// // // // // //         branchService.getBranchDetails(branch.branchId),
// // // // // //       ]);
// // // // // //       setAvailableVehicles(vehList);
// // // // // //       setSelectedBranch(details);
// // // // // //       setShowVehDialog(true);
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     }
// // // // // //   };

// // // // // //   const handleAssignEmployee = async (employeeId: number | undefined) => {
// // // // // //     if (!selectedBranch?.branchId || !employeeId) return;
// // // // // //     try {
// // // // // //       setProcessing(true);
// // // // // //       await branchService.assignEmployeeToBranch(selectedBranch.branchId, employeeId);
// // // // // //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// // // // // //       setSelectedBranch(updated);
// // // // // //       setAvailableEmployees(prev => prev.filter(e => e.employeeId !== employeeId));
// // // // // //       await fetchBranchesData();
// // // // // //       toast({ title: "Success", description: "Employee assigned successfully" });
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     } finally { setProcessing(false); }
// // // // // //   };

// // // // // //   const handleUnassignEmployee = async (employeeId: number | undefined) => {
// // // // // //     if (!selectedBranch?.branchId || !employeeId) return;
// // // // // //     try {
// // // // // //       setProcessing(true);
// // // // // //       await branchService.unassignEmployeeFromBranch(selectedBranch.branchId, employeeId);
// // // // // //       const [updated, empList] = await Promise.all([
// // // // // //         branchService.getBranchDetails(selectedBranch.branchId),
// // // // // //         branchService.getAvailableEmployees(),
// // // // // //       ]);
// // // // // //       setSelectedBranch(updated);
// // // // // //       setAvailableEmployees(empList);
// // // // // //       await fetchBranchesData();
// // // // // //       toast({ title: "Success", description: "Employee removed from branch" });
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     } finally { setProcessing(false); }
// // // // // //   };

// // // // // //   const handleAssignVehicle = async (vehicleId: number | undefined) => {
// // // // // //     if (!selectedBranch?.branchId || !vehicleId) return;
// // // // // //     try {
// // // // // //       setProcessing(true);
// // // // // //       await branchService.assignVehicleToBranch(selectedBranch.branchId, vehicleId);
// // // // // //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// // // // // //       setSelectedBranch(updated);
// // // // // //       setAvailableVehicles(prev => prev.filter(v => v.vehicleId !== vehicleId));
// // // // // //       await fetchBranchesData();
// // // // // //       toast({ title: "Success", description: "Vehicle assigned successfully" });
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     } finally { setProcessing(false); }
// // // // // //   };

// // // // // //   const handleUnassignVehicle = async (vehicleId: number | undefined) => {
// // // // // //     if (!selectedBranch?.branchId || !vehicleId) return;
// // // // // //     try {
// // // // // //       setProcessing(true);
// // // // // //       await branchService.unassignVehicleFromBranch(selectedBranch.branchId, vehicleId);
// // // // // //       const [updated, vehList] = await Promise.all([
// // // // // //         branchService.getBranchDetails(selectedBranch.branchId),
// // // // // //         branchService.getAvailableVehicles(),
// // // // // //       ]);
// // // // // //       setSelectedBranch(updated);
// // // // // //       setAvailableVehicles(vehList);
// // // // // //       await fetchBranchesData();
// // // // // //       toast({ title: "Success", description: "Vehicle removed from branch" });
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     } finally { setProcessing(false); }
// // // // // //   };

// // // // // //   // ─── Derived Stats ──────────────────────────────────────────────────────────
// // // // // //   const totalEmployees = branches.reduce((a, b) => a + (b.totalEmployees || 0), 0);
// // // // // //   const totalVehicles  = branches.reduce((a, b) => a + (b.totalVehicles  || 0), 0);
// // // // // //   const activeBranches = branches.filter(b => (b.status || "Active") === "Active").length;

// // // // // //   const filtered = branches.filter(b =>
// // // // // //     b.branchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // //     b.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // //     b.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // //     (b.branchCode || "").toLowerCase().includes(searchTerm.toLowerCase())
// // // // // //   );

// // // // // //   // ─── Branch Name Select (grouped by province) ───────────────────────────────
// // // // // //   const BranchNameSelect = ({ isEdit = false }: { isEdit?: boolean }) => (
// // // // // //     isEdit ? (
// // // // // //       <Input
// // // // // //         value={formData.branchName}
// // // // // //         onChange={e => setFormData(f => ({ ...f, branchName: e.target.value }))}
// // // // // //       />
// // // // // //     ) : (
// // // // // //       <Select value={formData.branchName} onValueChange={handleBranchNameChange}>
// // // // // //         <SelectTrigger><SelectValue placeholder="Choose a branch…" /></SelectTrigger>
// // // // // //         <SelectContent className="max-h-72">
// // // // // //           {PROVINCE_ORDER.map(province => {
// // // // // //             const branchesInProvince = BRANCHES_BY_PROVINCE[province];
// // // // // //             if (!branchesInProvince?.length) return null;
// // // // // //             return (
// // // // // //               <React.Fragment key={province}>
// // // // // //                 <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/60 flex items-center gap-1.5 sticky top-0 z-10">
// // // // // //                   <span>{PROVINCE_ICONS[province]}</span>
// // // // // //                   <span>{province}</span>
// // // // // //                 </div>
// // // // // //                 {branchesInProvince.map(branch => (
// // // // // //                   <SelectItem key={branch.name} value={branch.name} className="pl-6">
// // // // // //                     <span className="flex items-center gap-2">
// // // // // //                       {branch.name}
// // // // // //                       <BranchCodeBadge code={branch.code} />
// // // // // //                     </span>
// // // // // //                   </SelectItem>
// // // // // //                 ))}
// // // // // //               </React.Fragment>
// // // // // //             );
// // // // // //           })}
// // // // // //         </SelectContent>
// // // // // //       </Select>
// // // // // //     )
// // // // // //   );

// // // // // //   // ─── Shared Form Fields ─────────────────────────────────────────────────────
// // // // // //   const BranchFormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
// // // // // //     <div className="space-y-4">
// // // // // //       <div className="space-y-1.5">
// // // // // //         <Label>{isEdit ? "Branch Name" : "Select RITCO Branch *"}</Label>
// // // // // //         <BranchNameSelect isEdit={isEdit} />
// // // // // //       </div>

// // // // // //       {formData.branchName && (
// // // // // //         <div className="space-y-1.5">
// // // // // //           <Label>Branch Code</Label>
// // // // // //           <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-input bg-muted/40">
// // // // // //             <Hash className="w-4 h-4 text-teal-500 shrink-0" />
// // // // // //             <BranchCodeBadge code={getBranchCode(formData.branchName)} />
// // // // // //             <span className="text-xs text-muted-foreground ml-1">(auto-assigned)</span>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       )}

// // // // // //       <div className="space-y-1.5">
// // // // // //         <Label>Province / Location {!isEdit && "(auto-filled)"}</Label>
// // // // // //         <Input
// // // // // //           value={formData.location}
// // // // // //           readOnly={!isEdit}
// // // // // //           onChange={e => setFormData(f => ({ ...f, location: e.target.value }))}
// // // // // //           className={!isEdit ? "bg-muted text-muted-foreground" : ""}
// // // // // //           placeholder="Province"
// // // // // //         />
// // // // // //       </div>

// // // // // //       <div className="space-y-1.5">
// // // // // //         <Label className="flex items-center gap-1.5">
// // // // // //           <UserCheck className="w-4 h-4 text-primary" />
// // // // // //           Branch Manager
// // // // // //         </Label>
// // // // // //         <ManagerPicker
// // // // // //           employees={employees}
// // // // // //           selectedId={formData.managerId}
// // // // // //           selectedName={formData.manager}
// // // // // //           onSelect={handleManagerSelect}
// // // // // //         />
// // // // // //         <p className="text-xs text-muted-foreground">
// // // // // //           Choose from registered employees. A notification email will be sent on save.
// // // // // //         </p>
// // // // // //       </div>

// // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // //         <div className="space-y-1.5">
// // // // // //           <Label>Phone</Label>
// // // // // //           <Input
// // // // // //             placeholder="+250…"
// // // // // //             value={formData.phone}
// // // // // //             onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))}
// // // // // //           />
// // // // // //         </div>
// // // // // //         <div className="space-y-1.5">
// // // // // //           <Label>Email</Label>
// // // // // //           <Input
// // // // // //             type="email"
// // // // // //             placeholder="branch@ritco.rw"
// // // // // //             value={formData.email}
// // // // // //             onChange={e => setFormData(f => ({ ...f, email: e.target.value }))}
// // // // // //           />
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       <div className="space-y-1.5">
// // // // // //         <Label>Status</Label>
// // // // // //         <Select value={formData.status} onValueChange={val => setFormData(f => ({ ...f, status: val }))}>
// // // // // //           <SelectTrigger><SelectValue /></SelectTrigger>
// // // // // //           <SelectContent>
// // // // // //             <SelectItem value="Active">Active</SelectItem>
// // // // // //             <SelectItem value="Inactive">Inactive</SelectItem>
// // // // // //           </SelectContent>
// // // // // //         </Select>
// // // // // //       </div>

// // // // // //       <div className="space-y-1.5">
// // // // // //         <Label>Notes / Reports</Label>
// // // // // //         <Textarea
// // // // // //           placeholder="Any additional notes…"
// // // // // //           rows={2}
// // // // // //           value={formData.reportsOrNotes}
// // // // // //           onChange={e => setFormData(f => ({ ...f, reportsOrNotes: e.target.value }))}
// // // // // //         />
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );

// // // // // //   // ─── Loading State ──────────────────────────────────────────────────────────
// // // // // //   if (loading) {
// // // // // //     return (
// // // // // //       <div className="flex items-center justify-center h-96">
// // // // // //         <div className="text-center space-y-3">
// // // // // //           <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto" />
// // // // // //           <p className="text-muted-foreground text-sm">Loading branches…</p>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     );
// // // // // //   }

// // // // // //   // ─── Render ─────────────────────────────────────────────────────────────────
// // // // // //   return (
// // // // // //     <div className="space-y-6 p-1 animate-fade-in">

// // // // // //       {/* Header */}
// // // // // //       <div className="flex items-center justify-between flex-wrap gap-3">
// // // // // //         <div>
// // // // // //           <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
// // // // // //             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
// // // // // //               <Building2 className="w-4 h-4 text-white" />
// // // // // //             </div>
// // // // // //             Branches
// // // // // //           </h1>
// // // // // //           <p className="text-muted-foreground mt-1 text-sm">Manage RITCO branches across Rwanda</p>
// // // // // //         </div>

// // // // // //         <div className="flex gap-2">
// // // // // //           {canAdmin && (
// // // // // //             <Button 
// // // // // //               variant="outline" 
// // // // // //               size="sm" 
// // // // // //               onClick={fetchBranchesData}
// // // // // //               disabled={loading}
// // // // // //             >
// // // // // //               <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
// // // // // //               Refresh
// // // // // //             </Button>
// // // // // //           )}
          
// // // // // //           {canAdmin && (
// // // // // //             <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
// // // // // //               <DialogTrigger asChild>
// // // // // //                 <Button className="shadow-lg shadow-teal-500/20 bg-teal-600 hover:bg-teal-500">
// // // // // //                   <Plus className="w-4 h-4 mr-2" />Add Branch
// // // // // //                 </Button>
// // // // // //               </DialogTrigger>
// // // // // //               <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // // // // //                 <DialogHeader><DialogTitle>Create New Branch</DialogTitle></DialogHeader>
// // // // // //                 <form onSubmit={handleCreate} className="space-y-4 pt-2">
// // // // // //                   <BranchFormFields />
// // // // // //                   <Button type="submit" disabled={processing || !formData.branchName} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // // //                     {processing ? "Creating…" : "Create Branch"}
// // // // // //                   </Button>
// // // // // //                 </form>
// // // // // //               </DialogContent>
// // // // // //             </Dialog>
// // // // // //           )}
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       {/* Stats Cards */}
// // // // // //       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
// // // // // //         {[
// // // // // //           { title: "Total Branches",  value: branches.length, icon: <Building2 className="w-5 h-5" />,    color: "from-teal-500 to-cyan-600" },
// // // // // //           { title: "Active Branches", value: activeBranches,  icon: <CheckCircle2 className="w-5 h-5" />, color: "from-emerald-500 to-teal-500" },
// // // // // //           { title: "Total Employees", value: totalEmployees,  icon: <Users className="w-5 h-5" />,        color: "from-blue-500 to-blue-600" },
// // // // // //           { title: "Total Vehicles",  value: totalVehicles,   icon: <Car className="w-5 h-5" />,          color: "from-amber-500 to-orange-500" },
// // // // // //         ].map(s => (
// // // // // //           <div key={s.title} className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm">
// // // // // //             <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.color} opacity-10 rounded-bl-[50px]`} />
// // // // // //             <div className="flex items-center gap-3">
// // // // // //               <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white shadow-sm`}>
// // // // // //                 {s.icon}
// // // // // //               </div>
// // // // // //               <div>
// // // // // //                 <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</p>
// // // // // //                 <p className="text-2xl font-black text-foreground">{s.value}</p>
// // // // // //               </div>
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         ))}
// // // // // //       </div>

// // // // // //       {/* Search */}
// // // // // //       <div className="flex gap-2">
// // // // // //         <div className="relative flex-1">
// // // // // //           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// // // // // //           <Input
// // // // // //             placeholder="Search by name, location, manager, or branch code…"
// // // // // //             value={searchTerm}
// // // // // //             onChange={e => setSearchTerm(e.target.value)}
// // // // // //             className="pl-9"
// // // // // //           />
// // // // // //         </div>
// // // // // //         {searchTerm && (
// // // // // //           <Button variant="outline" onClick={() => setSearchTerm("")} className="px-3">
// // // // // //             <X className="w-4 h-4" />
// // // // // //           </Button>
// // // // // //         )}
// // // // // //       </div>

// // // // // //       {/* Branch Cards */}
// // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // // //         {filtered.length > 0 ? filtered.map(branch => (
// // // // // //           <Card key={branch.branchId} className="border-border/40 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 bg-white dark:bg-slate-900">
// // // // // //             <CardHeader className="pb-3">
// // // // // //               <div className="flex items-start justify-between">
// // // // // //                 <div className="space-y-1 flex-1">
// // // // // //                   <div className="flex items-center gap-2 flex-wrap">
// // // // // //                     <CardTitle className="text-lg font-black">{branch.branchName}</CardTitle>
// // // // // //                     <BranchCodeBadge code={branch.branchCode || getBranchCode(branch.branchName || "")} />
// // // // // //                   </div>
// // // // // //                   <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
// // // // // //                     <MapPin className="w-3.5 h-3.5 shrink-0" />
// // // // // //                     {branch.location || "Location not set"}
// // // // // //                   </div>
// // // // // //                   {branch.manager && (
// // // // // //                     <div className="flex items-center gap-2 mt-1">
// // // // // //                       {(() => {
// // // // // //                         const mgr = employees.find(
// // // // // //                           e => `${e.firstName} ${e.lastName}` === branch.manager
// // // // // //                         );
// // // // // //                         return mgr ? (
// // // // // //                           <EmployeeAvatar
// // // // // //                             profilePicture={mgr.profilePicture}
// // // // // //                             firstName={mgr.firstName}
// // // // // //                             lastName={mgr.lastName}
// // // // // //                             className="w-5 h-5"
// // // // // //                           />
// // // // // //                         ) : null;
// // // // // //                       })()}
// // // // // //                       <p className="text-xs text-muted-foreground">
// // // // // //                         Manager: <span className="font-semibold text-foreground">{branch.manager}</span>
// // // // // //                       </p>
// // // // // //                     </div>
// // // // // //                   )}
// // // // // //                 </div>
// // // // // //                 <StatusBadge status={branch.status} />
// // // // // //               </div>
// // // // // //             </CardHeader>
// // // // // //             <CardContent>
// // // // // //               <div className="grid grid-cols-2 gap-3 mb-4">
// // // // // //                 <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // // // // //                   <div className="flex items-center gap-2 mb-1">
// // // // // //                     <Users className="w-4 h-4 text-blue-500" />
// // // // // //                     <span className="text-xs text-muted-foreground">Employees</span>
// // // // // //                   </div>
// // // // // //                   <p className="text-2xl font-black">{branch.totalEmployees || 0}</p>
// // // // // //                 </div>
// // // // // //                 <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // // // // //                   <div className="flex items-center gap-2 mb-1">
// // // // // //                     <Car className="w-4 h-4 text-teal-500" />
// // // // // //                     <span className="text-xs text-muted-foreground">Vehicles</span>
// // // // // //                   </div>
// // // // // //                   <p className="text-2xl font-black">{branch.totalVehicles || 0}</p>
// // // // // //                 </div>
// // // // // //               </div>
              
// // // // // //               {branch.phone && (
// // // // // //                 <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
// // // // // //                   <Phone className="w-3 h-3" />{branch.phone}
// // // // // //                 </div>
// // // // // //               )}
// // // // // //               {branch.email && (
// // // // // //                 <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
// // // // // //                   <Mail className="w-3 h-3" />{branch.email}
// // // // // //                 </div>
// // // // // //               )}
              
// // // // // //               <div className="flex gap-2">
// // // // // //                 <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewDetails(branch)}>
// // // // // //                   <Eye className="w-4 h-4 mr-1" />Details
// // // // // //                 </Button>
// // // // // //                 {canAdmin && (
// // // // // //                   <>
// // // // // //                     <Button variant="outline" size="sm" title="Manage employees" onClick={() => openManageEmployees(branch)}>
// // // // // //                       <Users className="w-4 h-4" />
// // // // // //                     </Button>
// // // // // //                     <Button variant="outline" size="sm" title="Manage vehicles" onClick={() => openManageVehicles(branch)}>
// // // // // //                       <Car className="w-4 h-4" />
// // // // // //                     </Button>
// // // // // //                     <Button variant="outline" size="sm" title="Edit" onClick={() => openEdit(branch)}>
// // // // // //                       <Edit className="w-4 h-4" />
// // // // // //                     </Button>
// // // // // //                     <Button
// // // // // //                       variant="outline" size="sm" title="Delete" disabled={processing}
// // // // // //                       onClick={() => handleDelete(branch.branchId, branch.branchName || "")}
// // // // // //                     >
// // // // // //                       <Trash2 className="w-4 h-4 text-red-500" />
// // // // // //                     </Button>
// // // // // //                   </>
// // // // // //                 )}
// // // // // //               </div>
// // // // // //             </CardContent>
// // // // // //           </Card>
// // // // // //         )) : (
// // // // // //           <div className="col-span-full text-center py-16">
// // // // // //             <Building2 className="w-10 h-10 mx-auto mb-3 opacity-40" />
// // // // // //             <p className="text-muted-foreground font-medium">
// // // // // //               {searchTerm ? "No branches match your search" : "No branches found"}
// // // // // //             </p>
// // // // // //           </div>
// // // // // //         )}
// // // // // //       </div>

// // // // // //       {/* Edit Dialog */}
// // // // // //       {canAdmin && (
// // // // // //         <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
// // // // // //           <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // // // // //             <DialogHeader>
// // // // // //               <DialogTitle className="flex items-center gap-2">
// // // // // //                 Edit Branch — {selectedBranch?.branchName}
// // // // // //               </DialogTitle>
// // // // // //             </DialogHeader>
// // // // // //             <form onSubmit={handleEdit} className="space-y-4 pt-2">
// // // // // //               <BranchFormFields isEdit />
// // // // // //               <Button type="submit" disabled={processing} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // // //                 {processing ? "Saving…" : "Save Changes"}
// // // // // //               </Button>
// // // // // //             </form>
// // // // // //           </DialogContent>
// // // // // //         </Dialog>
// // // // // //       )}

// // // // // //       {/* Details Dialog */}
// // // // // //       <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
// // // // // //         <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
// // // // // //           <DialogHeader>
// // // // // //             <DialogTitle className="flex items-center gap-2">
// // // // // //               {selectedBranch?.branchName} — Details
// // // // // //             </DialogTitle>
// // // // // //           </DialogHeader>
// // // // // //           {selectedBranch && (
// // // // // //             <div className="space-y-5">
// // // // // //               <div className="grid grid-cols-2 gap-3">
// // // // // //                 <div className="p-3 rounded-xl bg-muted/40">
// // // // // //                   <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
// // // // // //                     <Users className="w-4 h-4" /><span className="text-xs">Employees</span>
// // // // // //                   </div>
// // // // // //                   <p className="text-2xl font-black">{selectedBranch.totalEmployees || 0}</p>
// // // // // //                 </div>
// // // // // //                 <div className="p-3 rounded-xl bg-muted/40">
// // // // // //                   <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
// // // // // //                     <Car className="w-4 h-4" /><span className="text-xs">Vehicles</span>
// // // // // //                   </div>
// // // // // //                   <p className="text-2xl font-black">{selectedBranch.totalVehicles || 0}</p>
// // // // // //                 </div>
// // // // // //               </div>
// // // // // //               <Button onClick={() => setShowDetailsDialog(false)} className="w-full bg-teal-600 hover:bg-teal-500">Close</Button>
// // // // // //             </div>
// // // // // //           )}
// // // // // //         </DialogContent>
// // // // // //       </Dialog>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default Branches;


// // // // // // src/pages/Branches.tsx
// // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // // // import { Button } from "@/components/ui/button";
// // // // // import { Badge } from "@/components/ui/badge";
// // // // // import { Input } from "@/components/ui/input";
// // // // // import { Label } from "@/components/ui/label";
// // // // // import { Textarea } from "@/components/ui/textarea";
// // // // // import {
// // // // //   Building2, Users, Car, MapPin, Plus, Eye, Trash2,
// // // // //   X, Phone, Mail, Edit, CheckCircle2, XCircle, UserCheck,
// // // // //   Search, Hash, RefreshCw,
// // // // // } from "lucide-react";
// // // // // import {
// // // // //   Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
// // // // // } from "@/components/ui/dialog";
// // // // // import {
// // // // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // // // } from "@/components/ui/select";
// // // // // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // // // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // // // import branchService, {
// // // // //   Branch, BranchWithDetails, EmployeeDTO, VehicleDTO,
// // // // // } from "@/services/branchService";
// // // // // import employeeService, { Employee } from "@/services/employeeService";
// // // // // import { useAuth } from "@/contexts/AuthContext";
// // // // // import { useToast } from "@/hooks/use-toast";

// // // // // // ─── All RITCO Branches with Codes and Locations ──────────────────────────────
// // // // // const RITCO_BRANCHES_DATA = [
// // // // //   { name: "Nyabugogo Bus Park", code: "KGL-001", province: "Kigali City" },
// // // // //   { name: "Nyamirambo",         code: "KGL-002", province: "Kigali City" },
// // // // //   { name: "Nyanza–Kicukiro",    code: "KGL-003", province: "Kigali City" },
// // // // //   { name: "Musanze",            code: "NOR-001", province: "Northern Province" },
// // // // //   { name: "Gicumbi",            code: "NOR-002", province: "Northern Province" },
// // // // //   { name: "Base",               code: "NOR-003", province: "Northern Province" },
// // // // //   { name: "Mukamira",           code: "NOR-004", province: "Northern Province" },
// // // // //   { name: "Rubavu",             code: "WST-001", province: "Western Province" },
// // // // //   { name: "Karongi",            code: "WST-002", province: "Western Province" },
// // // // //   { name: "Ngororero",          code: "WST-003", province: "Western Province" },
// // // // //   { name: "Rusizi",             code: "WST-004", province: "Western Province" },
// // // // //   { name: "Nyamasheke",         code: "WST-005", province: "Western Province" },
// // // // //   { name: "Muhanga",            code: "STH-001", province: "Southern Province" },
// // // // //   { name: "Ruhango",            code: "STH-002", province: "Southern Province" },
// // // // //   { name: "Nyanza",             code: "STH-003", province: "Southern Province" },
// // // // //   { name: "Huye",               code: "STH-004", province: "Southern Province" },
// // // // //   { name: "Nyamagabe",          code: "STH-005", province: "Southern Province" },
// // // // //   { name: "Kamembe",            code: "STH-006", province: "Southern Province" },
// // // // //   { name: "Rwamagana",          code: "EST-001", province: "Eastern Province" },
// // // // //   { name: "Kayonza",            code: "EST-002", province: "Eastern Province" },
// // // // //   { name: "Kagitumba",          code: "EST-003", province: "Eastern Province" },
// // // // //   { name: "Nyagatare",          code: "EST-004", province: "Eastern Province" },
// // // // //   { name: "Rusumo",             code: "EST-005", province: "Eastern Province" },
// // // // // ];

// // // // // const PROVINCE_ICONS: Record<string, string> = {
// // // // //   "Kigali City":       "🏙️",
// // // // //   "Northern Province": "🌄",
// // // // //   "Western Province":  "🌊",
// // // // //   "Southern Province": "🌾",
// // // // //   "Eastern Province":  "🌅",
// // // // // };

// // // // // const PROVINCE_ORDER = [
// // // // //   "Kigali City",
// // // // //   "Northern Province",
// // // // //   "Western Province",
// // // // //   "Southern Province",
// // // // //   "Eastern Province",
// // // // // ];

// // // // // // Group branches by province
// // // // // const BRANCHES_BY_PROVINCE: Record<string, typeof RITCO_BRANCHES_DATA> = {};
// // // // // RITCO_BRANCHES_DATA.forEach(branch => {
// // // // //   if (!BRANCHES_BY_PROVINCE[branch.province]) {
// // // // //     BRANCHES_BY_PROVINCE[branch.province] = [];
// // // // //   }
// // // // //   BRANCHES_BY_PROVINCE[branch.province].push(branch);
// // // // // });

// // // // // // Helper functions
// // // // // const getProvince = (branchName: string): string => {
// // // // //   const found = RITCO_BRANCHES_DATA.find(b => b.name === branchName);
// // // // //   return found?.province || "Other";
// // // // // };

// // // // // const getBranchCode = (branchName: string): string => {
// // // // //   const found = RITCO_BRANCHES_DATA.find(b => b.name === branchName);
// // // // //   return found?.code || "";
// // // // // };

// // // // // // ─── Branch Code Badge ────────────────────────────────────────────────────────
// // // // // const BranchCodeBadge = ({ code }: { code: string }) => (
// // // // //   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 text-xs font-mono font-semibold tracking-wide">
// // // // //     <Hash className="w-2.5 h-2.5" />
// // // // //     {code}
// // // // //   </span>
// // // // // );

// // // // // // ─── Status Badge ─────────────────────────────────────────────────────────────
// // // // // const StatusBadge = ({ status = "Active" }: { status?: string }) => (
// // // // //   <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
// // // // //     status === "Active"
// // // // //       ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
// // // // //       : "bg-slate-100 text-slate-600"
// // // // //   }`}>
// // // // //     {status === "Active" ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
// // // // //     {status}
// // // // //   </span>
// // // // // );

// // // // // // ─── Employee Avatar ──────────────────────────────────────────────────────────
// // // // // const EmployeeAvatar = ({
// // // // //   profilePicture, firstName, lastName,
// // // // //   className = "w-8 h-8",
// // // // // }: {
// // // // //   profilePicture?: string | null;
// // // // //   firstName?: string;
// // // // //   lastName?: string;
// // // // //   className?: string;
// // // // // }) => {
// // // // //   const src = profilePicture
// // // // //     ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
// // // // //     : null;
// // // // //   return (
// // // // //     <Avatar className={className}>
// // // // //       {src && <AvatarImage src={src} className="object-cover" />}
// // // // //       <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-600 text-white text-xs font-semibold">
// // // // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // // // //       </AvatarFallback>
// // // // //     </Avatar>
// // // // //   );
// // // // // };

// // // // // // ─── Manager Picker Dialog ────────────────────────────────────────────────────
// // // // // interface ManagerPickerProps {
// // // // //   employees: Employee[];
// // // // //   selectedId: string;
// // // // //   selectedName: string;
// // // // //   onSelect: (id: string, name: string) => void;
// // // // // }

// // // // // const ManagerPicker: React.FC<ManagerPickerProps> = ({
// // // // //   employees, selectedId, selectedName, onSelect,
// // // // // }) => {
// // // // //   const [open, setOpen] = useState(false);
// // // // //   const [query, setQuery] = useState("");

// // // // //   const filtered = employees.filter(emp => {
// // // // //     const full = `${emp.firstName} ${emp.lastName} ${emp.jobTitle ?? ""} ${emp.department ?? ""}`.toLowerCase();
// // // // //     return full.includes(query.toLowerCase());
// // // // //   });

// // // // //   const handlePick = (emp: Employee) => {
// // // // //     onSelect(String(emp.employeeId), `${emp.firstName} ${emp.lastName}`);
// // // // //     setOpen(false);
// // // // //     setQuery("");
// // // // //   };

// // // // //   const handleClear = (e: React.MouseEvent) => {
// // // // //     e.stopPropagation();
// // // // //     onSelect("", "");
// // // // //   };

// // // // //   const selected = selectedId
// // // // //     ? employees.find(e => String(e.employeeId) === selectedId)
// // // // //     : null;

// // // // //   return (
// // // // //     <Dialog open={open} onOpenChange={setOpen}>
// // // // //       <DialogTrigger asChild>
// // // // //         <button
// // // // //           type="button"
// // // // //           className="w-full flex items-center gap-3 px-3 py-2 rounded-md border border-input bg-background text-sm hover:bg-muted/50 transition-colors text-left"
// // // // //         >
// // // // //           {selected ? (
// // // // //             <>
// // // // //               <EmployeeAvatar
// // // // //                 profilePicture={selected.profilePicture}
// // // // //                 firstName={selected.firstName}
// // // // //                 lastName={selected.lastName}
// // // // //                 className="w-7 h-7 shrink-0"
// // // // //               />
// // // // //               <div className="flex-1 min-w-0">
// // // // //                 <p className="font-medium truncate">{selected.firstName} {selected.lastName}</p>
// // // // //                 {selected.jobTitle && (
// // // // //                   <p className="text-xs text-muted-foreground truncate">{selected.jobTitle}</p>
// // // // //                 )}
// // // // //               </div>
// // // // //               <span
// // // // //                 role="button"
// // // // //                 tabIndex={0}
// // // // //                 onClick={handleClear}
// // // // //                 onKeyDown={e => e.key === "Enter" && handleClear(e as unknown as React.MouseEvent)}
// // // // //                 className="ml-auto text-muted-foreground hover:text-foreground"
// // // // //               >
// // // // //                 <X className="w-3.5 h-3.5" />
// // // // //               </span>
// // // // //             </>
// // // // //           ) : (
// // // // //             <>
// // // // //               <UserCheck className="w-4 h-4 text-muted-foreground shrink-0" />
// // // // //               <span className="text-muted-foreground">
// // // // //                 {selectedName || "Select from existing employees…"}
// // // // //               </span>
// // // // //             </>
// // // // //           )}
// // // // //         </button>
// // // // //       </DialogTrigger>

// // // // //       <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden">
// // // // //         <DialogHeader className="px-4 pt-4 pb-3 border-b">
// // // // //           <DialogTitle className="text-sm font-semibold">Select Branch Manager</DialogTitle>
// // // // //         </DialogHeader>

// // // // //         <div className="px-3 py-2 border-b">
// // // // //           <div className="relative">
// // // // //             <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
// // // // //             <Input
// // // // //               autoFocus
// // // // //               placeholder="Search by name, job title…"
// // // // //               value={query}
// // // // //               onChange={e => setQuery(e.target.value)}
// // // // //               className="pl-8 h-8 text-sm"
// // // // //             />
// // // // //           </div>
// // // // //         </div>

// // // // //         <div className="max-h-72 overflow-y-auto py-1">
// // // // //           {filtered.length === 0 ? (
// // // // //             <p className="text-sm text-muted-foreground text-center py-6">No employees found.</p>
// // // // //           ) : (
// // // // //             filtered.map(emp => {
// // // // //               const isSelected = String(emp.employeeId) === selectedId;
// // // // //               return (
// // // // //                 <button
// // // // //                   key={emp.employeeId}
// // // // //                   type="button"
// // // // //                   onClick={() => handlePick(emp)}
// // // // //                   className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted/60 transition-colors ${
// // // // //                     isSelected ? "bg-primary/5" : ""
// // // // //                   }`}
// // // // //                 >
// // // // //                   <EmployeeAvatar
// // // // //                     profilePicture={emp.profilePicture}
// // // // //                     firstName={emp.firstName}
// // // // //                     lastName={emp.lastName}
// // // // //                     className="w-8 h-8 shrink-0"
// // // // //                   />
// // // // //                   <div className="flex-1 min-w-0">
// // // // //                     <p className="text-sm font-medium truncate">
// // // // //                       {emp.firstName} {emp.lastName}
// // // // //                     </p>
// // // // //                     <p className="text-xs text-muted-foreground truncate">
// // // // //                       {[emp.jobTitle, emp.department, emp.branchName]
// // // // //                         .filter(Boolean)
// // // // //                         .join(" · ")}
// // // // //                     </p>
// // // // //                   </div>
// // // // //                   {isSelected && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
// // // // //                 </button>
// // // // //               );
// // // // //             })
// // // // //           )}
// // // // //         </div>

// // // // //         <div className="px-4 py-2.5 border-t bg-muted/30">
// // // // //           <p className="text-xs text-muted-foreground flex items-center gap-1.5">
// // // // //             <Mail className="w-3 h-3" />
// // // // //             A notification email will be sent to the selected manager.
// // // // //           </p>
// // // // //         </div>
// // // // //       </DialogContent>
// // // // //     </Dialog>
// // // // //   );
// // // // // };

// // // // // // ─── Default Form ─────────────────────────────────────────────────────────────
// // // // // const emptyForm = {
// // // // //   branchName: "", location: "", manager: "", managerId: "",
// // // // //   phone: "", email: "", status: "Active", reportsOrNotes: "",
// // // // // };

// // // // // // ─── Main Component ───────────────────────────────────────────────────────────
// // // // // const Branches = () => {
// // // // //   const { user } = useAuth();
// // // // //   const { toast } = useToast();
// // // // //   const [branches, setBranches] = useState<Branch[]>([]);
// // // // //   const [employees, setEmployees] = useState<Employee[]>([]);
// // // // //   const [loading, setLoading] = useState(true);
// // // // //   const [searchTerm, setSearchTerm] = useState("");
// // // // //   const [showCreateDialog, setShowCreateDialog] = useState(false);
// // // // //   const [showEditDialog, setShowEditDialog] = useState(false);
// // // // //   const [showDetailsDialog, setShowDetailsDialog] = useState(false);
// // // // //   const [showEmpDialog, setShowEmpDialog] = useState(false);
// // // // //   const [showVehDialog, setShowVehDialog] = useState(false);
// // // // //   const [selectedBranch, setSelectedBranch] = useState<BranchWithDetails | null>(null);
// // // // //   const [availableEmployees, setAvailableEmployees] = useState<EmployeeDTO[]>([]);
// // // // //   const [availableVehicles, setAvailableVehicles] = useState<VehicleDTO[]>([]);
// // // // //   const [processing, setProcessing] = useState(false);
// // // // //   const [formData, setFormData] = useState({ ...emptyForm });
// // // // //   const canAdmin = user?.role === "admin";

// // // // //   // ─── Data Fetching ──────────────────────────────────────────────────────────
// // // // //   const fetchBranchesData = useCallback(async () => {
// // // // //     try {
// // // // //       setLoading(true);
// // // // //       console.log("Fetching branches...");
      
// // // // //       let branchData: Branch[] = [];
// // // // //       let empData: Employee[] = [];
      
// // // // //       // Fetch branches with fallback
// // // // //       try {
// // // // //         branchData = await branchService.getAllBranches();
// // // // //         console.log("Branches fetched from API:", branchData.length);
// // // // //       } catch (apiError) {
// // // // //         console.error("API failed, using fallback branch data:", apiError);
// // // // //         // Fallback branches with correct IDs from your database
// // // // //         branchData = [
// // // // //           { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30004, branchName: "Nyamirambo", branchCode: "KGL-002", location: "Kigali City", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30005, branchName: "Nyanza–Kicukiro", branchCode: "KGL-003", location: "Kigali City", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 1, branchName: "Musanze", branchCode: "NOR-001", location: "Northern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30006, branchName: "Gicumbi", branchCode: "NOR-002", location: "Northern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30007, branchName: "Base", branchCode: "NOR-003", location: "Northern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30008, branchName: "Mukamira", branchCode: "NOR-004", location: "Northern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 2, branchName: "Rubavu", branchCode: "WST-001", location: "Western Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30009, branchName: "Karongi", branchCode: "WST-002", location: "Western Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30010, branchName: "Ngororero", branchCode: "WST-003", location: "Western Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30011, branchName: "Rusizi", branchCode: "WST-004", location: "Western Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30012, branchName: "Nyamasheke", branchCode: "WST-005", location: "Western Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30013, branchName: "Muhanga", branchCode: "STH-001", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30014, branchName: "Ruhango", branchCode: "STH-002", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30015, branchName: "Nyanza", branchCode: "STH-003", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30016, branchName: "Huye", branchCode: "STH-004", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30017, branchName: "Nyamagabe", branchCode: "STH-005", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30018, branchName: "Kamembe", branchCode: "STH-006", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30019, branchName: "Rwamagana", branchCode: "EST-001", location: "Eastern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30020, branchName: "Kayonza", branchCode: "EST-002", location: "Eastern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30021, branchName: "Kagitumba", branchCode: "EST-003", location: "Eastern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30022, branchName: "Nyagatare", branchCode: "EST-004", location: "Eastern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //           { branchId: 30023, branchName: "Rusumo", branchCode: "EST-005", location: "Eastern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // // //         ];
// // // // //       }
      
// // // // //       // Fetch employees (this works with authentication)
// // // // //       try {
// // // // //         empData = await employeeService.getAllEmployees();
// // // // //         console.log("Employees fetched:", empData.length);
// // // // //       } catch (empError) {
// // // // //         console.error("Error fetching employees:", empError);
// // // // //         empData = [];
// // // // //       }
      
// // // // //       // Calculate employee counts from employees array (not from branch.totalEmployees)
// // // // //       const employeeCountByBranch = empData.reduce((acc, emp) => {
// // // // //         if (emp.branchId) {
// // // // //           acc[emp.branchId] = (acc[emp.branchId] || 0) + 1;
// // // // //         }
// // // // //         return acc;
// // // // //       }, {} as Record<number, number>);
      
// // // // //       console.log("Employee counts per branch:", employeeCountByBranch);
      
// // // // //       // Update branches with actual employee counts
// // // // //       const branchesWithActualCounts = branchData.map(branch => ({
// // // // //         ...branch,
// // // // //         totalEmployees: employeeCountByBranch[branch.branchId || 0] || 0
// // // // //       }));
      
// // // // //       console.log("Branches with calculated counts:", branchesWithActualCounts.map(b => ({ name: b.branchName, employees: b.totalEmployees })));
      
// // // // //       setBranches(branchesWithActualCounts);
// // // // //       setEmployees(empData);
      
// // // // //     } catch (err: unknown) {
// // // // //       const e = err as { message?: string };
// // // // //       console.error("Fetch error:", e);
// // // // //       toast({ 
// // // // //         title: "Error", 
// // // // //         description: e.message || "Failed to load data", 
// // // // //         variant: "destructive" 
// // // // //       });
// // // // //     } finally { 
// // // // //       setLoading(false); 
// // // // //     }
// // // // //   }, [toast]);

// // // // //   useEffect(() => { 
// // // // //     fetchBranchesData(); 
// // // // //   }, [fetchBranchesData]);

// // // // //   // ─── Form Helpers ───────────────────────────────────────────────────────────
// // // // //   const handleBranchNameChange = (branchName: string) => {
// // // // //     setFormData(f => ({ 
// // // // //       ...f, 
// // // // //       branchName, 
// // // // //       location: getProvince(branchName),
// // // // //     }));
// // // // //   };

// // // // //   const handleManagerSelect = (managerId: string, managerName: string) => {
// // // // //     const emp = employees.find(e => String(e.employeeId) === managerId);
// // // // //     setFormData(f => ({ ...f, managerId, manager: managerName }));
// // // // //   };

// // // // //   // ─── CRUD Handlers ──────────────────────────────────────────────────────────
// // // // //   const handleCreate = async (e: React.FormEvent) => {
// // // // //     e.preventDefault();
// // // // //     if (!formData.branchName) {
// // // // //       toast({ title: "Required", description: "Select a branch name", variant: "destructive" }); 
// // // // //       return;
// // // // //     }
// // // // //     try {
// // // // //       setProcessing(true);
// // // // //       await branchService.createBranch({
// // // // //         branchName: formData.branchName,
// // // // //         branchCode: getBranchCode(formData.branchName),
// // // // //         location: formData.location,
// // // // //         manager: formData.manager,
// // // // //         phone: formData.phone,
// // // // //         email: formData.email,
// // // // //         status: formData.status,
// // // // //         reportsOrNotes: formData.reportsOrNotes,
// // // // //       });
// // // // //       toast({ title: "Branch created", description: `${formData.branchName} added successfully.` });
// // // // //       setFormData({ ...emptyForm });
// // // // //       setShowCreateDialog(false);
// // // // //       await fetchBranchesData();
// // // // //     } catch (err: unknown) {
// // // // //       const e = err as { message?: string };
// // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // //     } finally { setProcessing(false); }
// // // // //   };

// // // // //   const openEdit = (branch: Branch) => {
// // // // //     setFormData({
// // // // //       branchName: branch.branchName || "", 
// // // // //       location: branch.location || "",
// // // // //       manager: branch.manager || "", 
// // // // //       managerId: "",
// // // // //       phone: branch.phone || "", 
// // // // //       email: branch.email || "",
// // // // //       status: branch.status || "Active",
// // // // //       reportsOrNotes: (branch as any).reportsOrNotes || "",
// // // // //     });
// // // // //     setSelectedBranch(branch as BranchWithDetails);
// // // // //     setShowEditDialog(true);
// // // // //   };

// // // // //   const handleEdit = async (e: React.FormEvent) => {
// // // // //     e.preventDefault();
// // // // //     if (!selectedBranch?.branchId) return;
// // // // //     try {
// // // // //       setProcessing(true);
// // // // //       await branchService.updateBranch(selectedBranch.branchId, {
// // // // //         branchName: formData.branchName,
// // // // //         branchCode: getBranchCode(formData.branchName) || selectedBranch.branchCode,
// // // // //         location: formData.location,
// // // // //         manager: formData.manager,
// // // // //         phone: formData.phone,
// // // // //         email: formData.email,
// // // // //         status: formData.status,
// // // // //         reportsOrNotes: formData.reportsOrNotes,
// // // // //       });
// // // // //       toast({ title: "Branch updated" });
// // // // //       setShowEditDialog(false);
// // // // //       await fetchBranchesData();
// // // // //     } catch (err: unknown) {
// // // // //       const e = err as { message?: string };
// // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // //     } finally { setProcessing(false); }
// // // // //   };

// // // // //   const handleDelete = async (branchId: number | undefined, name: string) => {
// // // // //     if (!branchId || !window.confirm(`Delete "${name}"? This action cannot be undone.`)) return;
// // // // //     try {
// // // // //       setProcessing(true);
// // // // //       await branchService.deleteBranch(branchId);
// // // // //       toast({ title: "Deleted", description: `${name} removed successfully.` });
// // // // //       await fetchBranchesData();
// // // // //     } catch (err: unknown) {
// // // // //       const e = err as { message?: string };
// // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // //     } finally { setProcessing(false); }
// // // // //   };

// // // // //   const handleViewDetails = async (branch: Branch) => {
// // // // //     if (!branch.branchId) return;
// // // // //     try {
// // // // //       const details = await branchService.getBranchDetails(branch.branchId);
// // // // //       setSelectedBranch(details);
// // // // //       setShowDetailsDialog(true);
// // // // //     } catch (err: unknown) {
// // // // //       const e = err as { message?: string };
// // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // //     }
// // // // //   };

// // // // //   const openManageEmployees = async (branch: Branch) => {
// // // // //     if (!branch.branchId) return;
// // // // //     try {
// // // // //       const [empList, details] = await Promise.all([
// // // // //         branchService.getAvailableEmployees(),
// // // // //         branchService.getBranchDetails(branch.branchId),
// // // // //       ]);
// // // // //       setAvailableEmployees(empList);
// // // // //       setSelectedBranch(details);
// // // // //       setShowEmpDialog(true);
// // // // //     } catch (err: unknown) {
// // // // //       const e = err as { message?: string };
// // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // //     }
// // // // //   };

// // // // //   const openManageVehicles = async (branch: Branch) => {
// // // // //     if (!branch.branchId) return;
// // // // //     try {
// // // // //       const [vehList, details] = await Promise.all([
// // // // //         branchService.getAvailableVehicles(),
// // // // //         branchService.getBranchDetails(branch.branchId),
// // // // //       ]);
// // // // //       setAvailableVehicles(vehList);
// // // // //       setSelectedBranch(details);
// // // // //       setShowVehDialog(true);
// // // // //     } catch (err: unknown) {
// // // // //       const e = err as { message?: string };
// // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // //     }
// // // // //   };

// // // // //   const handleAssignEmployee = async (employeeId: number | undefined) => {
// // // // //     if (!selectedBranch?.branchId || !employeeId) return;
// // // // //     try {
// // // // //       setProcessing(true);
// // // // //       await branchService.assignEmployeeToBranch(selectedBranch.branchId, employeeId);
// // // // //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// // // // //       setSelectedBranch(updated);
// // // // //       setAvailableEmployees(prev => prev.filter(e => e.employeeId !== employeeId));
// // // // //       await fetchBranchesData();
// // // // //       toast({ title: "Success", description: "Employee assigned successfully" });
// // // // //     } catch (err: unknown) {
// // // // //       const e = err as { message?: string };
// // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // //     } finally { setProcessing(false); }
// // // // //   };

// // // // //   const handleUnassignEmployee = async (employeeId: number | undefined) => {
// // // // //     if (!selectedBranch?.branchId || !employeeId) return;
// // // // //     try {
// // // // //       setProcessing(true);
// // // // //       await branchService.unassignEmployeeFromBranch(selectedBranch.branchId, employeeId);
// // // // //       const [updated, empList] = await Promise.all([
// // // // //         branchService.getBranchDetails(selectedBranch.branchId),
// // // // //         branchService.getAvailableEmployees(),
// // // // //       ]);
// // // // //       setSelectedBranch(updated);
// // // // //       setAvailableEmployees(empList);
// // // // //       await fetchBranchesData();
// // // // //       toast({ title: "Success", description: "Employee removed from branch" });
// // // // //     } catch (err: unknown) {
// // // // //       const e = err as { message?: string };
// // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // //     } finally { setProcessing(false); }
// // // // //   };

// // // // //   const handleAssignVehicle = async (vehicleId: number | undefined) => {
// // // // //     if (!selectedBranch?.branchId || !vehicleId) return;
// // // // //     try {
// // // // //       setProcessing(true);
// // // // //       await branchService.assignVehicleToBranch(selectedBranch.branchId, vehicleId);
// // // // //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// // // // //       setSelectedBranch(updated);
// // // // //       setAvailableVehicles(prev => prev.filter(v => v.vehicleId !== vehicleId));
// // // // //       await fetchBranchesData();
// // // // //       toast({ title: "Success", description: "Vehicle assigned successfully" });
// // // // //     } catch (err: unknown) {
// // // // //       const e = err as { message?: string };
// // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // //     } finally { setProcessing(false); }
// // // // //   };

// // // // //   const handleUnassignVehicle = async (vehicleId: number | undefined) => {
// // // // //     if (!selectedBranch?.branchId || !vehicleId) return;
// // // // //     try {
// // // // //       setProcessing(true);
// // // // //       await branchService.unassignVehicleFromBranch(selectedBranch.branchId, vehicleId);
// // // // //       const [updated, vehList] = await Promise.all([
// // // // //         branchService.getBranchDetails(selectedBranch.branchId),
// // // // //         branchService.getAvailableVehicles(),
// // // // //       ]);
// // // // //       setSelectedBranch(updated);
// // // // //       setAvailableVehicles(vehList);
// // // // //       await fetchBranchesData();
// // // // //       toast({ title: "Success", description: "Vehicle removed from branch" });
// // // // //     } catch (err: unknown) {
// // // // //       const e = err as { message?: string };
// // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // //     } finally { setProcessing(false); }
// // // // //   };

// // // // //   // ─── Derived Stats ──────────────────────────────────────────────────────────
// // // // //   // Calculate total employees from the actual employee data (not branch totals)
// // // // //   const totalEmployees = employees.length;
// // // // //   const totalVehicles = branches.reduce((a, b) => a + (b.totalVehicles || 0), 0);
// // // // //   const activeBranches = branches.filter(b => (b.status || "Active") === "Active").length;

// // // // //   const filtered = branches.filter(b =>
// // // // //     b.branchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // //     b.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // //     b.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // //     (b.branchCode || "").toLowerCase().includes(searchTerm.toLowerCase())
// // // // //   );

// // // // //   // ─── Branch Name Select (grouped by province) ───────────────────────────────
// // // // //   const BranchNameSelect = ({ isEdit = false }: { isEdit?: boolean }) => (
// // // // //     isEdit ? (
// // // // //       <Input
// // // // //         value={formData.branchName}
// // // // //         onChange={e => setFormData(f => ({ ...f, branchName: e.target.value }))}
// // // // //       />
// // // // //     ) : (
// // // // //       <Select value={formData.branchName} onValueChange={handleBranchNameChange}>
// // // // //         <SelectTrigger><SelectValue placeholder="Choose a branch…" /></SelectTrigger>
// // // // //         <SelectContent className="max-h-72">
// // // // //           {PROVINCE_ORDER.map(province => {
// // // // //             const branchesInProvince = BRANCHES_BY_PROVINCE[province];
// // // // //             if (!branchesInProvince?.length) return null;
// // // // //             return (
// // // // //               <React.Fragment key={province}>
// // // // //                 <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/60 flex items-center gap-1.5 sticky top-0 z-10">
// // // // //                   <span>{PROVINCE_ICONS[province]}</span>
// // // // //                   <span>{province}</span>
// // // // //                 </div>
// // // // //                 {branchesInProvince.map(branch => (
// // // // //                   <SelectItem key={branch.name} value={branch.name} className="pl-6">
// // // // //                     <span className="flex items-center gap-2">
// // // // //                       {branch.name}
// // // // //                       <BranchCodeBadge code={branch.code} />
// // // // //                     </span>
// // // // //                   </SelectItem>
// // // // //                 ))}
// // // // //               </React.Fragment>
// // // // //             );
// // // // //           })}
// // // // //         </SelectContent>
// // // // //       </Select>
// // // // //     )
// // // // //   );

// // // // //   // ─── Shared Form Fields ─────────────────────────────────────────────────────
// // // // //   const BranchFormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
// // // // //     <div className="space-y-4">
// // // // //       <div className="space-y-1.5">
// // // // //         <Label>{isEdit ? "Branch Name" : "Select RITCO Branch *"}</Label>
// // // // //         <BranchNameSelect isEdit={isEdit} />
// // // // //       </div>

// // // // //       {formData.branchName && (
// // // // //         <div className="space-y-1.5">
// // // // //           <Label>Branch Code</Label>
// // // // //           <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-input bg-muted/40">
// // // // //             <Hash className="w-4 h-4 text-teal-500 shrink-0" />
// // // // //             <BranchCodeBadge code={getBranchCode(formData.branchName)} />
// // // // //             <span className="text-xs text-muted-foreground ml-1">(auto-assigned)</span>
// // // // //           </div>
// // // // //         </div>
// // // // //       )}

// // // // //       <div className="space-y-1.5">
// // // // //         <Label>Province / Location {!isEdit && "(auto-filled)"}</Label>
// // // // //         <Input
// // // // //           value={formData.location}
// // // // //           readOnly={!isEdit}
// // // // //           onChange={e => setFormData(f => ({ ...f, location: e.target.value }))}
// // // // //           className={!isEdit ? "bg-muted text-muted-foreground" : ""}
// // // // //           placeholder="Province"
// // // // //         />
// // // // //       </div>

// // // // //       <div className="space-y-1.5">
// // // // //         <Label className="flex items-center gap-1.5">
// // // // //           <UserCheck className="w-4 h-4 text-primary" />
// // // // //           Branch Manager
// // // // //         </Label>
// // // // //         <ManagerPicker
// // // // //           employees={employees}
// // // // //           selectedId={formData.managerId}
// // // // //           selectedName={formData.manager}
// // // // //           onSelect={handleManagerSelect}
// // // // //         />
// // // // //         <p className="text-xs text-muted-foreground">
// // // // //           Choose from registered employees. A notification email will be sent on save.
// // // // //         </p>
// // // // //       </div>

// // // // //       <div className="grid grid-cols-2 gap-4">
// // // // //         <div className="space-y-1.5">
// // // // //           <Label>Phone</Label>
// // // // //           <Input
// // // // //             placeholder="+250…"
// // // // //             value={formData.phone}
// // // // //             onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))}
// // // // //           />
// // // // //         </div>
// // // // //         <div className="space-y-1.5">
// // // // //           <Label>Email</Label>
// // // // //           <Input
// // // // //             type="email"
// // // // //             placeholder="branch@ritco.rw"
// // // // //             value={formData.email}
// // // // //             onChange={e => setFormData(f => ({ ...f, email: e.target.value }))}
// // // // //           />
// // // // //         </div>
// // // // //       </div>

// // // // //       <div className="space-y-1.5">
// // // // //         <Label>Status</Label>
// // // // //         <Select value={formData.status} onValueChange={val => setFormData(f => ({ ...f, status: val }))}>
// // // // //           <SelectTrigger><SelectValue /></SelectTrigger>
// // // // //           <SelectContent>
// // // // //             <SelectItem value="Active">Active</SelectItem>
// // // // //             <SelectItem value="Inactive">Inactive</SelectItem>
// // // // //           </SelectContent>
// // // // //         </Select>
// // // // //       </div>

// // // // //       <div className="space-y-1.5">
// // // // //         <Label>Notes / Reports</Label>
// // // // //         <Textarea
// // // // //           placeholder="Any additional notes…"
// // // // //           rows={2}
// // // // //           value={formData.reportsOrNotes}
// // // // //           onChange={e => setFormData(f => ({ ...f, reportsOrNotes: e.target.value }))}
// // // // //         />
// // // // //       </div>
// // // // //     </div>
// // // // //   );

// // // // //   // ─── Loading State ──────────────────────────────────────────────────────────
// // // // //   if (loading) {
// // // // //     return (
// // // // //       <div className="flex items-center justify-center h-96">
// // // // //         <div className="text-center space-y-3">
// // // // //           <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto" />
// // // // //           <p className="text-muted-foreground text-sm">Loading branches…</p>
// // // // //         </div>
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   // ─── Render ─────────────────────────────────────────────────────────────────
// // // // //   return (
// // // // //     <div className="space-y-6 p-1 animate-fade-in">

// // // // //       {/* Header */}
// // // // //       <div className="flex items-center justify-between flex-wrap gap-3">
// // // // //         <div>
// // // // //           <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
// // // // //             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
// // // // //               <Building2 className="w-4 h-4 text-white" />
// // // // //             </div>
// // // // //             Branches
// // // // //           </h1>
// // // // //           <p className="text-muted-foreground mt-1 text-sm">Manage RITCO branches across Rwanda</p>
// // // // //         </div>

// // // // //         <div className="flex gap-2">
// // // // //           {canAdmin && (
// // // // //             <Button 
// // // // //               variant="outline" 
// // // // //               size="sm" 
// // // // //               onClick={fetchBranchesData}
// // // // //               disabled={loading}
// // // // //             >
// // // // //               <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
// // // // //               Refresh
// // // // //             </Button>
// // // // //           )}
          
// // // // //           {canAdmin && (
// // // // //             <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
// // // // //               <DialogTrigger asChild>
// // // // //                 <Button className="shadow-lg shadow-teal-500/20 bg-teal-600 hover:bg-teal-500">
// // // // //                   <Plus className="w-4 h-4 mr-2" />Add Branch
// // // // //                 </Button>
// // // // //               </DialogTrigger>
// // // // //               <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // // // //                 <DialogHeader><DialogTitle>Create New Branch</DialogTitle></DialogHeader>
// // // // //                 <form onSubmit={handleCreate} className="space-y-4 pt-2">
// // // // //                   <BranchFormFields />
// // // // //                   <Button type="submit" disabled={processing || !formData.branchName} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // //                     {processing ? "Creating…" : "Create Branch"}
// // // // //                   </Button>
// // // // //                 </form>
// // // // //               </DialogContent>
// // // // //             </Dialog>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* Stats Cards */}
// // // // //       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
// // // // //         {[
// // // // //           { title: "Total Branches",  value: branches.length, icon: <Building2 className="w-5 h-5" />,    color: "from-teal-500 to-cyan-600" },
// // // // //           { title: "Active Branches", value: activeBranches,  icon: <CheckCircle2 className="w-5 h-5" />, color: "from-emerald-500 to-teal-500" },
// // // // //           { title: "Total Employees", value: totalEmployees,  icon: <Users className="w-5 h-5" />,        color: "from-blue-500 to-blue-600" },
// // // // //           { title: "Total Vehicles",  value: totalVehicles,   icon: <Car className="w-5 h-5" />,          color: "from-amber-500 to-orange-500" },
// // // // //         ].map(s => (
// // // // //           <div key={s.title} className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm">
// // // // //             <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.color} opacity-10 rounded-bl-[50px]`} />
// // // // //             <div className="flex items-center gap-3">
// // // // //               <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white shadow-sm`}>
// // // // //                 {s.icon}
// // // // //               </div>
// // // // //               <div>
// // // // //                 <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</p>
// // // // //                 <p className="text-2xl font-black text-foreground">{s.value}</p>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         ))}
// // // // //       </div>

// // // // //       {/* Search */}
// // // // //       <div className="flex gap-2">
// // // // //         <div className="relative flex-1">
// // // // //           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// // // // //           <Input
// // // // //             placeholder="Search by name, location, manager, or branch code…"
// // // // //             value={searchTerm}
// // // // //             onChange={e => setSearchTerm(e.target.value)}
// // // // //             className="pl-9"
// // // // //           />
// // // // //         </div>
// // // // //         {searchTerm && (
// // // // //           <Button variant="outline" onClick={() => setSearchTerm("")} className="px-3">
// // // // //             <X className="w-4 h-4" />
// // // // //           </Button>
// // // // //         )}
// // // // //       </div>

// // // // //       {/* Branch Cards */}
// // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // //         {filtered.length > 0 ? filtered.map(branch => (
// // // // //           <Card key={branch.branchId} className="border-border/40 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 bg-white dark:bg-slate-900">
// // // // //             <CardHeader className="pb-3">
// // // // //               <div className="flex items-start justify-between">
// // // // //                 <div className="space-y-1 flex-1">
// // // // //                   <div className="flex items-center gap-2 flex-wrap">
// // // // //                     <CardTitle className="text-lg font-black">{branch.branchName}</CardTitle>
// // // // //                     <BranchCodeBadge code={branch.branchCode || getBranchCode(branch.branchName || "")} />
// // // // //                   </div>
// // // // //                   <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
// // // // //                     <MapPin className="w-3.5 h-3.5 shrink-0" />
// // // // //                     {branch.location || "Location not set"}
// // // // //                   </div>
// // // // //                   {branch.manager && (
// // // // //                     <div className="flex items-center gap-2 mt-1">
// // // // //                       {(() => {
// // // // //                         const mgr = employees.find(
// // // // //                           e => `${e.firstName} ${e.lastName}` === branch.manager
// // // // //                         );
// // // // //                         return mgr ? (
// // // // //                           <EmployeeAvatar
// // // // //                             profilePicture={mgr.profilePicture}
// // // // //                             firstName={mgr.firstName}
// // // // //                             lastName={mgr.lastName}
// // // // //                             className="w-5 h-5"
// // // // //                           />
// // // // //                         ) : null;
// // // // //                       })()}
// // // // //                       <p className="text-xs text-muted-foreground">
// // // // //                         Manager: <span className="font-semibold text-foreground">{branch.manager}</span>
// // // // //                       </p>
// // // // //                     </div>
// // // // //                   )}
// // // // //                 </div>
// // // // //                 <StatusBadge status={branch.status} />
// // // // //               </div>
// // // // //             </CardHeader>
// // // // //             <CardContent>
// // // // //               <div className="grid grid-cols-2 gap-3 mb-4">
// // // // //                 <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // // // //                   <div className="flex items-center gap-2 mb-1">
// // // // //                     <Users className="w-4 h-4 text-blue-500" />
// // // // //                     <span className="text-xs text-muted-foreground">Employees</span>
// // // // //                   </div>
// // // // //                   <p className="text-2xl font-black">{branch.totalEmployees || 0}</p>
// // // // //                 </div>
// // // // //                 <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // // // //                   <div className="flex items-center gap-2 mb-1">
// // // // //                     <Car className="w-4 h-4 text-teal-500" />
// // // // //                     <span className="text-xs text-muted-foreground">Vehicles</span>
// // // // //                   </div>
// // // // //                   <p className="text-2xl font-black">{branch.totalVehicles || 0}</p>
// // // // //                 </div>
// // // // //               </div>
              
// // // // //               {branch.phone && (
// // // // //                 <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
// // // // //                   <Phone className="w-3 h-3" />{branch.phone}
// // // // //                 </div>
// // // // //               )}
// // // // //               {branch.email && (
// // // // //                 <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
// // // // //                   <Mail className="w-3 h-3" />{branch.email}
// // // // //                 </div>
// // // // //               )}
              
// // // // //               <div className="flex gap-2">
// // // // //                 <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewDetails(branch)}>
// // // // //                   <Eye className="w-4 h-4 mr-1" />Details
// // // // //                 </Button>
// // // // //                 {canAdmin && (
// // // // //                   <>
// // // // //                     <Button variant="outline" size="sm" title="Manage employees" onClick={() => openManageEmployees(branch)}>
// // // // //                       <Users className="w-4 h-4" />
// // // // //                     </Button>
// // // // //                     <Button variant="outline" size="sm" title="Manage vehicles" onClick={() => openManageVehicles(branch)}>
// // // // //                       <Car className="w-4 h-4" />
// // // // //                     </Button>
// // // // //                     <Button variant="outline" size="sm" title="Edit" onClick={() => openEdit(branch)}>
// // // // //                       <Edit className="w-4 h-4" />
// // // // //                     </Button>
// // // // //                     <Button
// // // // //                       variant="outline" size="sm" title="Delete" disabled={processing}
// // // // //                       onClick={() => handleDelete(branch.branchId, branch.branchName || "")}
// // // // //                     >
// // // // //                       <Trash2 className="w-4 h-4 text-red-500" />
// // // // //                     </Button>
// // // // //                   </>
// // // // //                 )}
// // // // //               </div>
// // // // //             </CardContent>
// // // // //           </Card>
// // // // //         )) : (
// // // // //           <div className="col-span-full text-center py-16">
// // // // //             <Building2 className="w-10 h-10 mx-auto mb-3 opacity-40" />
// // // // //             <p className="text-muted-foreground font-medium">
// // // // //               {searchTerm ? "No branches match your search" : "No branches found"}
// // // // //             </p>
// // // // //           </div>
// // // // //         )}
// // // // //       </div>

// // // // //       {/* Edit Dialog */}
// // // // //       {canAdmin && (
// // // // //         <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
// // // // //           <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // // // //             <DialogHeader>
// // // // //               <DialogTitle className="flex items-center gap-2">
// // // // //                 Edit Branch — {selectedBranch?.branchName}
// // // // //               </DialogTitle>
// // // // //             </DialogHeader>
// // // // //             <form onSubmit={handleEdit} className="space-y-4 pt-2">
// // // // //               <BranchFormFields isEdit />
// // // // //               <Button type="submit" disabled={processing} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // //                 {processing ? "Saving…" : "Save Changes"}
// // // // //               </Button>
// // // // //             </form>
// // // // //           </DialogContent>
// // // // //         </Dialog>
// // // // //       )}

// // // // //       {/* Details Dialog */}
// // // // //       <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
// // // // //         <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
// // // // //           <DialogHeader>
// // // // //             <DialogTitle className="flex items-center gap-2">
// // // // //               {selectedBranch?.branchName} — Details
// // // // //             </DialogTitle>
// // // // //           </DialogHeader>
// // // // //           {selectedBranch && (
// // // // //             <div className="space-y-5">
// // // // //               <div className="grid grid-cols-2 gap-3">
// // // // //                 <div className="p-3 rounded-xl bg-muted/40">
// // // // //                   <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
// // // // //                     <Users className="w-4 h-4" /><span className="text-xs">Employees</span>
// // // // //                   </div>
// // // // //                   <p className="text-2xl font-black">{selectedBranch.totalEmployees || 0}</p>
// // // // //                 </div>
// // // // //                 <div className="p-3 rounded-xl bg-muted/40">
// // // // //                   <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
// // // // //                     <Car className="w-4 h-4" /><span className="text-xs">Vehicles</span>
// // // // //                   </div>
// // // // //                   <p className="text-2xl font-black">{selectedBranch.totalVehicles || 0}</p>
// // // // //                 </div>
// // // // //               </div>
// // // // //               <Button onClick={() => setShowDetailsDialog(false)} className="w-full bg-teal-600 hover:bg-teal-500">Close</Button>
// // // // //             </div>
// // // // //           )}
// // // // //         </DialogContent>
// // // // //       </Dialog>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Branches;



// // // // // src/pages/Branches.tsx
// // // // import React, { useState, useEffect, useCallback } from "react";
// // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // // import { Button } from "@/components/ui/button";
// // // // import { Badge } from "@/components/ui/badge";
// // // // import { Input } from "@/components/ui/input";
// // // // import { Label } from "@/components/ui/label";
// // // // import { Textarea } from "@/components/ui/textarea";
// // // // import {
// // // //   Building2, Users, Car, MapPin, Plus, Eye, Trash2,
// // // //   X, Phone, Mail, Edit, CheckCircle2, XCircle, UserCheck,
// // // //   Search, Hash, RefreshCw, AlertTriangle,
// // // // } from "lucide-react";
// // // // import {
// // // //   Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
// // // //   DialogDescription,
// // // // } from "@/components/ui/dialog";
// // // // import {
// // // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // // } from "@/components/ui/select";
// // // // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // // import branchService, {
// // // //   Branch, BranchWithDetails, EmployeeDTO, VehicleDTO,
// // // // } from "@/services/branchService";
// // // // import employeeService, { Employee } from "@/services/employeeService";
// // // // import { useAuth } from "@/contexts/AuthContext";
// // // // import { useToast } from "@/hooks/use-toast";

// // // // // ─── All RITCO Branches with Codes and Locations ──────────────────────────────
// // // // const RITCO_BRANCHES_DATA = [
// // // //   { name: "Nyabugogo Bus Park", code: "KGL-001", province: "Kigali City" },
// // // //   { name: "Nyamirambo",         code: "KGL-002", province: "Kigali City" },
// // // //   { name: "Nyanza–Kicukiro",    code: "KGL-003", province: "Kigali City" },
// // // //   { name: "Musanze",            code: "NOR-001", province: "Northern Province" },
// // // //   { name: "Gicumbi",            code: "NOR-002", province: "Northern Province" },
// // // //   { name: "Base",               code: "NOR-003", province: "Northern Province" },
// // // //   { name: "Mukamira",           code: "NOR-004", province: "Northern Province" },
// // // //   { name: "Rubavu",             code: "WST-001", province: "Western Province" },
// // // //   { name: "Karongi",            code: "WST-002", province: "Western Province" },
// // // //   { name: "Ngororero",          code: "WST-003", province: "Western Province" },
// // // //   { name: "Rusizi",             code: "WST-004", province: "Western Province" },
// // // //   { name: "Nyamasheke",         code: "WST-005", province: "Western Province" },
// // // //   { name: "Muhanga",            code: "STH-001", province: "Southern Province" },
// // // //   { name: "Ruhango",            code: "STH-002", province: "Southern Province" },
// // // //   { name: "Nyanza",             code: "STH-003", province: "Southern Province" },
// // // //   { name: "Huye",               code: "STH-004", province: "Southern Province" },
// // // //   { name: "Nyamagabe",          code: "STH-005", province: "Southern Province" },
// // // //   { name: "Kamembe",            code: "STH-006", province: "Southern Province" },
// // // //   { name: "Rwamagana",          code: "EST-001", province: "Eastern Province" },
// // // //   { name: "Kayonza",            code: "EST-002", province: "Eastern Province" },
// // // //   { name: "Kagitumba",          code: "EST-003", province: "Eastern Province" },
// // // //   { name: "Nyagatare",          code: "EST-004", province: "Eastern Province" },
// // // //   { name: "Rusumo",             code: "EST-005", province: "Eastern Province" },
// // // // ];

// // // // const PROVINCE_ICONS: Record<string, string> = {
// // // //   "Kigali City":       "🏙️",
// // // //   "Northern Province": "🌄",
// // // //   "Western Province":  "🌊",
// // // //   "Southern Province":  "🌾",
// // // //   "Eastern Province":  "🌅",
// // // // };

// // // // const PROVINCE_ORDER = [
// // // //   "Kigali City",
// // // //   "Northern Province",
// // // //   "Western Province",
// // // //   "Southern Province",
// // // //   "Eastern Province",
// // // // ];

// // // // // Group branches by province
// // // // const BRANCHES_BY_PROVINCE: Record<string, typeof RITCO_BRANCHES_DATA> = {};
// // // // RITCO_BRANCHES_DATA.forEach(branch => {
// // // //   if (!BRANCHES_BY_PROVINCE[branch.province]) {
// // // //     BRANCHES_BY_PROVINCE[branch.province] = [];
// // // //   }
// // // //   BRANCHES_BY_PROVINCE[branch.province].push(branch);
// // // // });

// // // // // Helper functions
// // // // const getProvince = (branchName: string): string => {
// // // //   const found = RITCO_BRANCHES_DATA.find(b => b.name === branchName);
// // // //   return found?.province || "Other";
// // // // };

// // // // const getBranchCode = (branchName: string): string => {
// // // //   const found = RITCO_BRANCHES_DATA.find(b => b.name === branchName);
// // // //   return found?.code || "";
// // // // };

// // // // // ─── Branch Code Badge ────────────────────────────────────────────────────────
// // // // const BranchCodeBadge = ({ code }: { code: string }) => (
// // // //   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 text-xs font-mono font-semibold tracking-wide">
// // // //     <Hash className="w-2.5 h-2.5" />
// // // //     {code}
// // // //   </span>
// // // // );

// // // // // ─── Status Badge ─────────────────────────────────────────────────────────────
// // // // const StatusBadge = ({ status = "Active" }: { status?: string }) => (
// // // //   <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
// // // //     status === "Active"
// // // //       ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
// // // //       : "bg-slate-100 text-slate-600"
// // // //   }`}>
// // // //     {status === "Active" ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
// // // //     {status}
// // // //   </span>
// // // // );

// // // // // ─── Employee Avatar ──────────────────────────────────────────────────────────
// // // // const EmployeeAvatar = ({
// // // //   profilePicture, firstName, lastName,
// // // //   className = "w-8 h-8",
// // // // }: {
// // // //   profilePicture?: string | null;
// // // //   firstName?: string;
// // // //   lastName?: string;
// // // //   className?: string;
// // // // }) => {
// // // //   const src = profilePicture
// // // //     ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
// // // //     : null;
// // // //   return (
// // // //     <Avatar className={className}>
// // // //       {src && <AvatarImage src={src} className="object-cover" />}
// // // //       <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-600 text-white text-xs font-semibold">
// // // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // // //       </AvatarFallback>
// // // //     </Avatar>
// // // //   );
// // // // };

// // // // // ─── Manager Picker Dialog ────────────────────────────────────────────────────
// // // // interface ManagerPickerProps {
// // // //   employees: Employee[];
// // // //   selectedId: string;
// // // //   selectedName: string;
// // // //   onSelect: (id: string, name: string) => void;
// // // // }

// // // // const ManagerPicker: React.FC<ManagerPickerProps> = ({
// // // //   employees, selectedId, selectedName, onSelect,
// // // // }) => {
// // // //   const [open, setOpen] = useState(false);
// // // //   const [query, setQuery] = useState("");

// // // //   const filtered = employees.filter(emp => {
// // // //     const full = `${emp.firstName} ${emp.lastName} ${emp.jobTitle ?? ""} ${emp.department ?? ""}`.toLowerCase();
// // // //     return full.includes(query.toLowerCase());
// // // //   });

// // // //   const handlePick = (emp: Employee) => {
// // // //     onSelect(String(emp.employeeId), `${emp.firstName} ${emp.lastName}`);
// // // //     setOpen(false);
// // // //     setQuery("");
// // // //   };

// // // //   const handleClear = (e: React.MouseEvent) => {
// // // //     e.stopPropagation();
// // // //     onSelect("", "");
// // // //   };

// // // //   const selected = selectedId
// // // //     ? employees.find(e => String(e.employeeId) === selectedId)
// // // //     : null;

// // // //   return (
// // // //     <Dialog open={open} onOpenChange={setOpen}>
// // // //       <DialogTrigger asChild>
// // // //         <button
// // // //           type="button"
// // // //           className="w-full flex items-center gap-3 px-3 py-2 rounded-md border border-input bg-background text-sm hover:bg-muted/50 transition-colors text-left"
// // // //         >
// // // //           {selected ? (
// // // //             <>
// // // //               <EmployeeAvatar
// // // //                 profilePicture={selected.profilePicture}
// // // //                 firstName={selected.firstName}
// // // //                 lastName={selected.lastName}
// // // //                 className="w-7 h-7 shrink-0"
// // // //               />
// // // //               <div className="flex-1 min-w-0">
// // // //                 <p className="font-medium truncate">{selected.firstName} {selected.lastName}</p>
// // // //                 {selected.jobTitle && (
// // // //                   <p className="text-xs text-muted-foreground truncate">{selected.jobTitle}</p>
// // // //                 )}
// // // //               </div>
// // // //               <span
// // // //                 role="button"
// // // //                 tabIndex={0}
// // // //                 onClick={handleClear}
// // // //                 onKeyDown={e => e.key === "Enter" && handleClear(e as unknown as React.MouseEvent)}
// // // //                 className="ml-auto text-muted-foreground hover:text-foreground"
// // // //               >
// // // //                 <X className="w-3.5 h-3.5" />
// // // //               </span>
// // // //             </>
// // // //           ) : (
// // // //             <>
// // // //               <UserCheck className="w-4 h-4 text-muted-foreground shrink-0" />
// // // //               <span className="text-muted-foreground">
// // // //                 {selectedName || "Select from existing employees…"}
// // // //               </span>
// // // //             </>
// // // //           )}
// // // //         </button>
// // // //       </DialogTrigger>

// // // //       <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden">
// // // //         <DialogHeader className="px-4 pt-4 pb-3 border-b">
// // // //           <DialogTitle className="text-sm font-semibold">Select Branch Manager</DialogTitle>
// // // //         </DialogHeader>

// // // //         <div className="px-3 py-2 border-b">
// // // //           <div className="relative">
// // // //             <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
// // // //             <Input
// // // //               autoFocus
// // // //               placeholder="Search by name, job title…"
// // // //               value={query}
// // // //               onChange={e => setQuery(e.target.value)}
// // // //               className="pl-8 h-8 text-sm"
// // // //             />
// // // //           </div>
// // // //         </div>

// // // //         <div className="max-h-72 overflow-y-auto py-1">
// // // //           {filtered.length === 0 ? (
// // // //             <p className="text-sm text-muted-foreground text-center py-6">No employees found.</p>
// // // //           ) : (
// // // //             filtered.map(emp => {
// // // //               const isSelected = String(emp.employeeId) === selectedId;
// // // //               return (
// // // //                 <button
// // // //                   key={emp.employeeId}
// // // //                   type="button"
// // // //                   onClick={() => handlePick(emp)}
// // // //                   className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted/60 transition-colors ${
// // // //                     isSelected ? "bg-primary/5" : ""
// // // //                   }`}
// // // //                 >
// // // //                   <EmployeeAvatar
// // // //                     profilePicture={emp.profilePicture}
// // // //                     firstName={emp.firstName}
// // // //                     lastName={emp.lastName}
// // // //                     className="w-8 h-8 shrink-0"
// // // //                   />
// // // //                   <div className="flex-1 min-w-0">
// // // //                     <p className="text-sm font-medium truncate">
// // // //                       {emp.firstName} {emp.lastName}
// // // //                     </p>
// // // //                     <p className="text-xs text-muted-foreground truncate">
// // // //                       {[emp.jobTitle, emp.department, emp.branchName]
// // // //                         .filter(Boolean)
// // // //                         .join(" · ")}
// // // //                     </p>
// // // //                   </div>
// // // //                   {isSelected && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
// // // //                 </button>
// // // //               );
// // // //             })
// // // //           )}
// // // //         </div>

// // // //         <div className="px-4 py-2.5 border-t bg-muted/30">
// // // //           <p className="text-xs text-muted-foreground flex items-center gap-1.5">
// // // //             <Mail className="w-3 h-3" />
// // // //             A notification email will be sent to the selected manager.
// // // //           </p>
// // // //         </div>
// // // //       </DialogContent>
// // // //     </Dialog>
// // // //   );
// // // // };

// // // // // ─── Default Form ─────────────────────────────────────────────────────────────
// // // // const emptyForm = {
// // // //   branchName: "", location: "", manager: "", managerId: "",
// // // //   phone: "", email: "", status: "Active", reportsOrNotes: "",
// // // // };

// // // // // ─── Main Component ───────────────────────────────────────────────────────────
// // // // const Branches = () => {
// // // //   const { user } = useAuth();
// // // //   const { toast } = useToast();
// // // //   const [branches, setBranches] = useState<Branch[]>([]);
// // // //   const [employees, setEmployees] = useState<Employee[]>([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [searchTerm, setSearchTerm] = useState("");
// // // //   const [showCreateDialog, setShowCreateDialog] = useState(false);
// // // //   const [showEditDialog, setShowEditDialog] = useState(false);
// // // //   const [showDetailsDialog, setShowDetailsDialog] = useState(false);
// // // //   const [showEmpDialog, setShowEmpDialog] = useState(false);
// // // //   const [showVehDialog, setShowVehDialog] = useState(false);
// // // //   const [selectedBranch, setSelectedBranch] = useState<BranchWithDetails | null>(null);
// // // //   const [availableEmployees, setAvailableEmployees] = useState<EmployeeDTO[]>([]);
// // // //   const [availableVehicles, setAvailableVehicles] = useState<VehicleDTO[]>([]);
// // // //   const [processing, setProcessing] = useState(false);
// // // //   const [formData, setFormData] = useState({ ...emptyForm });
// // // //   const canAdmin = user?.role === "admin";

// // // //   // ─── Data Fetching ──────────────────────────────────────────────────────────
// // // //   const fetchBranchesData = useCallback(async () => {
// // // //     try {
// // // //       setLoading(true);
// // // //       console.log("Fetching branches...");
      
// // // //       let branchData: Branch[] = [];
// // // //       let empData: Employee[] = [];
      
// // // //       // Fetch branches with fallback
// // // //       try {
// // // //         branchData = await branchService.getAllBranches();
// // // //         console.log("Branches fetched from API:", branchData.length);
// // // //       } catch (apiError) {
// // // //         console.error("API failed, using fallback branch data:", apiError);
// // // //         // Fallback branches with correct IDs from your database
// // // //         branchData = [
// // // //           { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30004, branchName: "Nyamirambo", branchCode: "KGL-002", location: "Kigali City", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30005, branchName: "Nyanza–Kicukiro", branchCode: "KGL-003", location: "Kigali City", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 1, branchName: "Musanze", branchCode: "NOR-001", location: "Northern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30006, branchName: "Gicumbi", branchCode: "NOR-002", location: "Northern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30007, branchName: "Base", branchCode: "NOR-003", location: "Northern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30008, branchName: "Mukamira", branchCode: "NOR-004", location: "Northern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 2, branchName: "Rubavu", branchCode: "WST-001", location: "Western Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30009, branchName: "Karongi", branchCode: "WST-002", location: "Western Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30010, branchName: "Ngororero", branchCode: "WST-003", location: "Western Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30011, branchName: "Rusizi", branchCode: "WST-004", location: "Western Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30012, branchName: "Nyamasheke", branchCode: "WST-005", location: "Western Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30013, branchName: "Muhanga", branchCode: "STH-001", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30014, branchName: "Ruhango", branchCode: "STH-002", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30015, branchName: "Nyanza", branchCode: "STH-003", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30016, branchName: "Huye", branchCode: "STH-004", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30017, branchName: "Nyamagabe", branchCode: "STH-005", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30018, branchName: "Kamembe", branchCode: "STH-006", location: "Southern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30019, branchName: "Rwamagana", branchCode: "EST-001", location: "Eastern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30020, branchName: "Kayonza", branchCode: "EST-002", location: "Eastern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30021, branchName: "Kagitumba", branchCode: "EST-003", location: "Eastern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30022, branchName: "Nyagatare", branchCode: "EST-004", location: "Eastern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //           { branchId: 30023, branchName: "Rusumo", branchCode: "EST-005", location: "Eastern Province", status: "Active", totalEmployees: 0, totalVehicles: 0 },
// // // //         ];
// // // //       }
      
// // // //       // Fetch employees (this works with authentication)
// // // //       try {
// // // //         empData = await employeeService.getAllEmployees();
// // // //         console.log("Employees fetched:", empData.length);
// // // //       } catch (empError) {
// // // //         console.error("Error fetching employees:", empError);
// // // //         empData = [];
// // // //       }
      
// // // //       // Calculate employee counts from employees array (not from branch.totalEmployees)
// // // //       const employeeCountByBranch = empData.reduce((acc, emp) => {
// // // //         if (emp.branchId) {
// // // //           acc[emp.branchId] = (acc[emp.branchId] || 0) + 1;
// // // //         }
// // // //         return acc;
// // // //       }, {} as Record<number, number>);
      
// // // //       console.log("Employee counts per branch:", employeeCountByBranch);
      
// // // //       // Update branches with actual employee counts
// // // //       const branchesWithActualCounts = branchData.map(branch => ({
// // // //         ...branch,
// // // //         totalEmployees: employeeCountByBranch[branch.branchId || 0] || 0
// // // //       }));
      
// // // //       console.log("Branches with calculated counts:", branchesWithActualCounts.map(b => ({ name: b.branchName, employees: b.totalEmployees })));
      
// // // //       setBranches(branchesWithActualCounts);
// // // //       setEmployees(empData);
      
// // // //     } catch (err: unknown) {
// // // //       const e = err as { message?: string };
// // // //       console.error("Fetch error:", e);
// // // //       toast({ 
// // // //         title: "Error", 
// // // //         description: e.message || "Failed to load data", 
// // // //         variant: "destructive" 
// // // //       });
// // // //     } finally { 
// // // //       setLoading(false); 
// // // //     }
// // // //   }, [toast]);

// // // //   useEffect(() => { 
// // // //     fetchBranchesData(); 
// // // //   }, [fetchBranchesData]);

// // // //   // ─── Form Helpers ───────────────────────────────────────────────────────────
// // // //   const handleBranchNameChange = (branchName: string) => {
// // // //     setFormData(f => ({ 
// // // //       ...f, 
// // // //       branchName, 
// // // //       location: getProvince(branchName),
// // // //     }));
// // // //   };

// // // //   const handleManagerSelect = (managerId: string, managerName: string) => {
// // // //     const emp = employees.find(e => String(e.employeeId) === managerId);
// // // //     setFormData(f => ({ ...f, managerId, manager: managerName }));
// // // //   };

// // // //   // ─── CRUD Handlers with Employee Validation ─────────────────────────────────
// // // //   const handleCreate = async (e: React.FormEvent) => {
// // // //     e.preventDefault();
// // // //     if (!formData.branchName) {
// // // //       toast({ title: "Required", description: "Select a branch name", variant: "destructive" }); 
// // // //       return;
// // // //     }
    
// // // //     // VALIDATION: Branch must have at least one employee assigned
// // // //     // Check if any employee exists to assign to this branch
// // // //     if (employees.length === 0) {
// // // //       toast({ 
// // // //         title: "Cannot Create Branch", 
// // // //         description: "You need to have at least one employee in the system before creating a branch. Please add employees first.", 
// // // //         variant: "destructive" 
// // // //       });
// // // //       return;
// // // //     }
    
// // // //     // Check if the selected manager is a valid employee (if manager is selected)
// // // //     if (formData.managerId && !employees.find(e => String(e.employeeId) === formData.managerId)) {
// // // //       toast({ 
// // // //         title: "Invalid Manager", 
// // // //         description: "Please select a valid employee as branch manager.", 
// // // //         variant: "destructive" 
// // // //       });
// // // //       return;
// // // //     }
    
// // // //     try {
// // // //       setProcessing(true);
// // // //       const newBranch = await branchService.createBranch({
// // // //         branchName: formData.branchName,
// // // //         branchCode: getBranchCode(formData.branchName),
// // // //         location: formData.location,
// // // //         manager: formData.manager,
// // // //         phone: formData.phone,
// // // //         email: formData.email,
// // // //         status: formData.status,
// // // //         reportsOrNotes: formData.reportsOrNotes,
// // // //       });
      
// // // //       // After creating the branch, prompt to assign employees
// // // //       toast({ 
// // // //         title: "Branch Created", 
// // // //         description: `${formData.branchName} added successfully. You can now assign employees to this branch.` 
// // // //       });
// // // //       setFormData({ ...emptyForm });
// // // //       setShowCreateDialog(false);
// // // //       await fetchBranchesData();
      
// // // //       // Optionally open the employee assignment dialog for the new branch
// // // //       if (newBranch.branchId) {
// // // //         const details = await branchService.getBranchDetails(newBranch.branchId);
// // // //         setSelectedBranch(details);
// // // //         const empList = await branchService.getAvailableEmployees();
// // // //         setAvailableEmployees(empList);
// // // //         setShowEmpDialog(true);
// // // //       }
      
// // // //     } catch (err: unknown) {
// // // //       const e = err as { message?: string };
// // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // //     } finally { setProcessing(false); }
// // // //   };

// // // //   const openEdit = (branch: Branch) => {
// // // //     setFormData({
// // // //       branchName: branch.branchName || "", 
// // // //       location: branch.location || "",
// // // //       manager: branch.manager || "", 
// // // //       managerId: "",
// // // //       phone: branch.phone || "", 
// // // //       email: branch.email || "",
// // // //       status: branch.status || "Active",
// // // //       reportsOrNotes: (branch as any).reportsOrNotes || "",
// // // //     });
// // // //     setSelectedBranch(branch as BranchWithDetails);
// // // //     setShowEditDialog(true);
// // // //   };

// // // //   const handleEdit = async (e: React.FormEvent) => {
// // // //     e.preventDefault();
// // // //     if (!selectedBranch?.branchId) return;
    
// // // //     // If the branch has no employees, prevent editing certain fields?
// // // //     // Allow editing but show warning
// // // //     if (selectedBranch.totalEmployees === 0) {
// // // //       toast({ 
// // // //         title: "Warning", 
// // // //         description: "This branch has no employees assigned. Consider assigning employees to keep the branch active.", 
// // // //         variant: "default" 
// // // //       });
// // // //     }
    
// // // //     try {
// // // //       setProcessing(true);
// // // //       await branchService.updateBranch(selectedBranch.branchId, {
// // // //         branchName: formData.branchName,
// // // //         branchCode: getBranchCode(formData.branchName) || selectedBranch.branchCode,
// // // //         location: formData.location,
// // // //         manager: formData.manager,
// // // //         phone: formData.phone,
// // // //         email: formData.email,
// // // //         status: formData.status,
// // // //         reportsOrNotes: formData.reportsOrNotes,
// // // //       });
// // // //       toast({ title: "Branch updated" });
// // // //       setShowEditDialog(false);
// // // //       await fetchBranchesData();
// // // //     } catch (err: unknown) {
// // // //       const e = err as { message?: string };
// // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // //     } finally { setProcessing(false); }
// // // //   };

// // // //   const handleDelete = async (branchId: number | undefined, name: string) => {
// // // //     if (!branchId) return;
    
// // // //     // VALIDATION: Check if branch has employees before deletion
// // // //     const branch = branches.find(b => b.branchId === branchId);
// // // //     if (branch && branch.totalEmployees && branch.totalEmployees > 0) {
// // // //       toast({ 
// // // //         title: "Cannot Delete Branch", 
// // // //         description: `This branch has ${branch.totalEmployees} employee(s) assigned. Please reassign or remove all employees from this branch before deleting.`, 
// // // //         variant: "destructive" 
// // // //       });
// // // //       return;
// // // //     }
    
// // // //     if (!window.confirm(`Delete "${name}"? This action cannot be undone.`)) return;
// // // //     try {
// // // //       setProcessing(true);
// // // //       await branchService.deleteBranch(branchId);
// // // //       toast({ title: "Deleted", description: `${name} removed successfully.` });
// // // //       await fetchBranchesData();
// // // //     } catch (err: unknown) {
// // // //       const e = err as { message?: string };
// // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // //     } finally { setProcessing(false); }
// // // //   };

// // // //   const handleViewDetails = async (branch: Branch) => {
// // // //     if (!branch.branchId) return;
// // // //     try {
// // // //       const details = await branchService.getBranchDetails(branch.branchId);
// // // //       setSelectedBranch(details);
// // // //       setShowDetailsDialog(true);
// // // //     } catch (err: unknown) {
// // // //       const e = err as { message?: string };
// // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // //     }
// // // //   };

// // // //   const openManageEmployees = async (branch: Branch) => {
// // // //     if (!branch.branchId) return;
// // // //     try {
// // // //       const [empList, details] = await Promise.all([
// // // //         branchService.getAvailableEmployees(),
// // // //         branchService.getBranchDetails(branch.branchId),
// // // //       ]);
// // // //       setAvailableEmployees(empList);
// // // //       setSelectedBranch(details);
// // // //       setShowEmpDialog(true);
// // // //     } catch (err: unknown) {
// // // //       const e = err as { message?: string };
// // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // //     }
// // // //   };

// // // //   const openManageVehicles = async (branch: Branch) => {
// // // //     if (!branch.branchId) return;
// // // //     try {
// // // //       const [vehList, details] = await Promise.all([
// // // //         branchService.getAvailableVehicles(),
// // // //         branchService.getBranchDetails(branch.branchId),
// // // //       ]);
// // // //       setAvailableVehicles(vehList);
// // // //       setSelectedBranch(details);
// // // //       setShowVehDialog(true);
// // // //     } catch (err: unknown) {
// // // //       const e = err as { message?: string };
// // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // //     }
// // // //   };

// // // //   const handleAssignEmployee = async (employeeId: number | undefined) => {
// // // //     if (!selectedBranch?.branchId || !employeeId) return;
// // // //     try {
// // // //       setProcessing(true);
// // // //       await branchService.assignEmployeeToBranch(selectedBranch.branchId, employeeId);
// // // //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// // // //       setSelectedBranch(updated);
// // // //       setAvailableEmployees(prev => prev.filter(e => e.employeeId !== employeeId));
// // // //       await fetchBranchesData();
// // // //       toast({ title: "Success", description: "Employee assigned successfully" });
// // // //     } catch (err: unknown) {
// // // //       const e = err as { message?: string };
// // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // //     } finally { setProcessing(false); }
// // // //   };

// // // //   const handleUnassignEmployee = async (employeeId: number | undefined) => {
// // // //     if (!selectedBranch?.branchId || !employeeId) return;
// // // //     try {
// // // //       setProcessing(true);
// // // //       await branchService.unassignEmployeeFromBranch(selectedBranch.branchId, employeeId);
// // // //       const [updated, empList] = await Promise.all([
// // // //         branchService.getBranchDetails(selectedBranch.branchId),
// // // //         branchService.getAvailableEmployees(),
// // // //       ]);
// // // //       setSelectedBranch(updated);
// // // //       setAvailableEmployees(empList);
// // // //       await fetchBranchesData();
// // // //       toast({ title: "Success", description: "Employee removed from branch" });
// // // //     } catch (err: unknown) {
// // // //       const e = err as { message?: string };
// // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // //     } finally { setProcessing(false); }
// // // //   };

// // // //   const handleAssignVehicle = async (vehicleId: number | undefined) => {
// // // //     if (!selectedBranch?.branchId || !vehicleId) return;
// // // //     try {
// // // //       setProcessing(true);
// // // //       await branchService.assignVehicleToBranch(selectedBranch.branchId, vehicleId);
// // // //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// // // //       setSelectedBranch(updated);
// // // //       setAvailableVehicles(prev => prev.filter(v => v.vehicleId !== vehicleId));
// // // //       await fetchBranchesData();
// // // //       toast({ title: "Success", description: "Vehicle assigned successfully" });
// // // //     } catch (err: unknown) {
// // // //       const e = err as { message?: string };
// // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // //     } finally { setProcessing(false); }
// // // //   };

// // // //   const handleUnassignVehicle = async (vehicleId: number | undefined) => {
// // // //     if (!selectedBranch?.branchId || !vehicleId) return;
// // // //     try {
// // // //       setProcessing(true);
// // // //       await branchService.unassignVehicleFromBranch(selectedBranch.branchId, vehicleId);
// // // //       const [updated, vehList] = await Promise.all([
// // // //         branchService.getBranchDetails(selectedBranch.branchId),
// // // //         branchService.getAvailableVehicles(),
// // // //       ]);
// // // //       setSelectedBranch(updated);
// // // //       setAvailableVehicles(vehList);
// // // //       await fetchBranchesData();
// // // //       toast({ title: "Success", description: "Vehicle removed from branch" });
// // // //     } catch (err: unknown) {
// // // //       const e = err as { message?: string };
// // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // //     } finally { setProcessing(false); }
// // // //   };

// // // //   // ─── Derived Stats ──────────────────────────────────────────────────────────
// // // //   // Calculate total employees from the actual employee data (not branch totals)
// // // //   const totalEmployees = employees.length;
// // // //   const totalVehicles = branches.reduce((a, b) => a + (b.totalVehicles || 0), 0);
// // // //   const activeBranches = branches.filter(b => (b.status || "Active") === "Active").length;
// // // //   // Branches with employees (valid branches)
// // // //   const validBranches = branches.filter(b => (b.totalEmployees || 0) > 0);
// // // //   const emptyBranches = branches.filter(b => (b.totalEmployees || 0) === 0);

// // // //   const filtered = branches.filter(b =>
// // // //     b.branchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // //     b.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // //     b.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // //     (b.branchCode || "").toLowerCase().includes(searchTerm.toLowerCase())
// // // //   );

// // // //   // ─── Branch Name Select (grouped by province) ───────────────────────────────
// // // //   const BranchNameSelect = ({ isEdit = false }: { isEdit?: boolean }) => (
// // // //     isEdit ? (
// // // //       <Input
// // // //         value={formData.branchName}
// // // //         onChange={e => setFormData(f => ({ ...f, branchName: e.target.value }))}
// // // //       />
// // // //     ) : (
// // // //       <Select value={formData.branchName} onValueChange={handleBranchNameChange}>
// // // //         <SelectTrigger><SelectValue placeholder="Choose a branch…" /></SelectTrigger>
// // // //         <SelectContent className="max-h-72">
// // // //           {PROVINCE_ORDER.map(province => {
// // // //             const branchesInProvince = BRANCHES_BY_PROVINCE[province];
// // // //             if (!branchesInProvince?.length) return null;
// // // //             return (
// // // //               <React.Fragment key={province}>
// // // //                 <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/60 flex items-center gap-1.5 sticky top-0 z-10">
// // // //                   <span>{PROVINCE_ICONS[province]}</span>
// // // //                   <span>{province}</span>
// // // //                 </div>
// // // //                 {branchesInProvince.map(branch => (
// // // //                   <SelectItem key={branch.name} value={branch.name} className="pl-6">
// // // //                     <span className="flex items-center gap-2">
// // // //                       {branch.name}
// // // //                       <BranchCodeBadge code={branch.code} />
// // // //                     </span>
// // // //                   </SelectItem>
// // // //                 ))}
// // // //               </React.Fragment>
// // // //             );
// // // //           })}
// // // //         </SelectContent>
// // // //       </Select>
// // // //     )
// // // //   );

// // // //   // ─── Shared Form Fields ─────────────────────────────────────────────────────
// // // //   const BranchFormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
// // // //     <div className="space-y-4">
// // // //       <div className="space-y-1.5">
// // // //         <Label>{isEdit ? "Branch Name" : "Select RITCO Branch *"}</Label>
// // // //         <BranchNameSelect isEdit={isEdit} />
// // // //       </div>

// // // //       {formData.branchName && (
// // // //         <div className="space-y-1.5">
// // // //           <Label>Branch Code</Label>
// // // //           <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-input bg-muted/40">
// // // //             <Hash className="w-4 h-4 text-teal-500 shrink-0" />
// // // //             <BranchCodeBadge code={getBranchCode(formData.branchName)} />
// // // //             <span className="text-xs text-muted-foreground ml-1">(auto-assigned)</span>
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       <div className="space-y-1.5">
// // // //         <Label>Province / Location {!isEdit && "(auto-filled)"}</Label>
// // // //         <Input
// // // //           value={formData.location}
// // // //           readOnly={!isEdit}
// // // //           onChange={e => setFormData(f => ({ ...f, location: e.target.value }))}
// // // //           className={!isEdit ? "bg-muted text-muted-foreground" : ""}
// // // //           placeholder="Province"
// // // //         />
// // // //       </div>

// // // //       <div className="space-y-1.5">
// // // //         <Label className="flex items-center gap-1.5">
// // // //           <UserCheck className="w-4 h-4 text-primary" />
// // // //           Branch Manager
// // // //         </Label>
// // // //         <ManagerPicker
// // // //           employees={employees}
// // // //           selectedId={formData.managerId}
// // // //           selectedName={formData.manager}
// // // //           onSelect={handleManagerSelect}
// // // //         />
// // // //         <p className="text-xs text-muted-foreground">
// // // //           Choose from registered employees. A notification email will be sent on save.
// // // //         </p>
// // // //       </div>

// // // //       <div className="grid grid-cols-2 gap-4">
// // // //         <div className="space-y-1.5">
// // // //           <Label>Phone</Label>
// // // //           <Input
// // // //             placeholder="+250…"
// // // //             value={formData.phone}
// // // //             onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))}
// // // //           />
// // // //         </div>
// // // //         <div className="space-y-1.5">
// // // //           <Label>Email</Label>
// // // //           <Input
// // // //             type="email"
// // // //             placeholder="branch@ritco.rw"
// // // //             value={formData.email}
// // // //             onChange={e => setFormData(f => ({ ...f, email: e.target.value }))}
// // // //           />
// // // //         </div>
// // // //       </div>

// // // //       <div className="space-y-1.5">
// // // //         <Label>Status</Label>
// // // //         <Select value={formData.status} onValueChange={val => setFormData(f => ({ ...f, status: val }))}>
// // // //           <SelectTrigger><SelectValue /></SelectTrigger>
// // // //           <SelectContent>
// // // //             <SelectItem value="Active">Active</SelectItem>
// // // //             <SelectItem value="Inactive">Inactive</SelectItem>
// // // //           </SelectContent>
// // // //         </Select>
// // // //       </div>

// // // //       <div className="space-y-1.5">
// // // //         <Label>Notes / Reports</Label>
// // // //         <Textarea
// // // //           placeholder="Any additional notes…"
// // // //           rows={2}
// // // //           value={formData.reportsOrNotes}
// // // //           onChange={e => setFormData(f => ({ ...f, reportsOrNotes: e.target.value }))}
// // // //         />
// // // //       </div>
      
// // // //       {/* Warning for branches without employees */}
// // // //       {!isEdit && employees.length === 0 && (
// // // //         <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
// // // //           <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
// // // //           <p className="text-xs text-amber-700">
// // // //             No employees exist in the system. Please add employees first before creating a branch.
// // // //           </p>
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );

// // // //   // ─── Loading State ──────────────────────────────────────────────────────────
// // // //   if (loading) {
// // // //     return (
// // // //       <div className="flex items-center justify-center h-96">
// // // //         <div className="text-center space-y-3">
// // // //           <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto" />
// // // //           <p className="text-muted-foreground text-sm">Loading branches…</p>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   // ─── Render ─────────────────────────────────────────────────────────────────
// // // //   return (
// // // //     <div className="space-y-6 p-1 animate-fade-in">

// // // //       {/* Header */}
// // // //       <div className="flex items-center justify-between flex-wrap gap-3">
// // // //         <div>
// // // //           <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
// // // //             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
// // // //               <Building2 className="w-4 h-4 text-white" />
// // // //             </div>
// // // //             Branches
// // // //           </h1>
// // // //           <p className="text-muted-foreground mt-1 text-sm">Manage RITCO branches across Rwanda</p>
// // // //         </div>

// // // //         <div className="flex gap-2">
// // // //           {canAdmin && (
// // // //             <Button 
// // // //               variant="outline" 
// // // //               size="sm" 
// // // //               onClick={fetchBranchesData}
// // // //               disabled={loading}
// // // //             >
// // // //               <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
// // // //               Refresh
// // // //             </Button>
// // // //           )}
          
// // // //           {canAdmin && (
// // // //             <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
// // // //               <DialogTrigger asChild>
// // // //                 <Button 
// // // //                   className="shadow-lg shadow-blue-500/20 bg-blue-600 hover:bg-blue-500"
// // // //                   disabled={employees.length === 0}
// // // //                   title={employees.length === 0 ? "Add employees before creating a branch" : ""}
// // // //                 >
// // // //                   <Plus className="w-4 h-4 mr-2" />Add Branch
// // // //                 </Button>
// // // //               </DialogTrigger>
// // // //               <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // // //                 <DialogHeader>
// // // //                   <DialogTitle>Create New Branch</DialogTitle>
// // // //                   <DialogDescription>
// // // //                     Branches can only be created when there are employees to assign.
// // // //                   </DialogDescription>
// // // //                 </DialogHeader>
// // // //                 <form onSubmit={handleCreate} className="space-y-4 pt-2">
// // // //                   <BranchFormFields />
// // // //                   <Button type="submit" disabled={processing || !formData.branchName || employees.length === 0} className="w-full bg-blue-600 hover:bg-blue-500">
// // // //                     {processing ? "Creating…" : "Create Branch"}
// // // //                   </Button>
// // // //                 </form>
// // // //               </DialogContent>
// // // //             </Dialog>
// // // //           )}
// // // //         </div>
// // // //       </div>

// // // //       {/* Warning Banner - Branches without employees */}
// // // //       {emptyBranches.length > 0 && (
// // // //         <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50 border border-blue-200">
// // // //           <AlertTriangle className="w-5 h-5 text-blue-600 shrink-0" />
// // // //           <div className="flex-1">
// // // //             <p className="text-sm font-semibold text-blue-800">Branches Without Employees</p>
// // // //             <p className="text-xs text-blue-700">
// // // //               The following branches have no employees assigned and will be hidden from normal view: 
// // // //               {emptyBranches.map(b => b.branchName).join(", ")}
// // // //             </p>
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       {/* Stats Cards */}
// // // //       {/* <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
// // // //         {[
// // // //           { title: "Total Branches",  value: branches.length, icon: <Building2 className="w-5 h-5" />,    color: "from-blue-500 to-blue-600" },
// // // //           { title: "Active Branches", value: activeBranches,  icon: <CheckCircle2 className="w-5 h-5" />, color: "from-blue-500 to-blue-600" },
// // // //           { title: "Branches with Employees", value: validBranches.length, icon: <Users className="w-5 h-5" />, color: "from-blue-500 to-blue-600" },
// // // //           { title: "Total Employees",  value: totalEmployees,  icon: <UserCheck className="w-5 h-5" />,    color: "from-blue-500 to-blue-600" },
// // // //         ].map(s => (
// // // //           <div key={s.title} className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm">
// // // //             <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.color} opacity-10 rounded-bl-[50px]`} />
// // // //             <div className="flex items-center gap-3">
// // // //               <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white shadow-sm`}>
// // // //                 {s.icon}
// // // //               </div>
// // // //               <div>
// // // //                 <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</p>
// // // //                 <p className="text-2xl font-black text-foreground">{s.value}</p>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         ))}
// // // //       </div> */}

// // // //       {/* Search */}
// // // //       <div className="flex gap-2">
// // // //         <div className="relative flex-1">
// // // //           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// // // //           <Input
// // // //             placeholder="Search by name, location, manager, or branch code…"
// // // //             value={searchTerm}
// // // //             onChange={e => setSearchTerm(e.target.value)}
// // // //             className="pl-9"
// // // //           />
// // // //         </div>
// // // //         {searchTerm && (
// // // //           <Button variant="outline" onClick={() => setSearchTerm("")} className="px-3">
// // // //             <X className="w-4 h-4" />
// // // //           </Button>
// // // //         )}
// // // //       </div>

// // // //       {/* Branch Cards - Only show branches with employees (valid branches) */}
// // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // //         {filtered.filter(b => (b.totalEmployees || 0) > 0).length > 0 ? 
// // // //           filtered.filter(b => (b.totalEmployees || 0) > 0).map(branch => (
// // // //             <Card key={branch.branchId} className="border-border/40 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 bg-white dark:bg-slate-900">
// // // //               <CardHeader className="pb-3">
// // // //                 <div className="flex items-start justify-between">
// // // //                   <div className="space-y-1 flex-1">
// // // //                     <div className="flex items-center gap-2 flex-wrap">
// // // //                       <CardTitle className="text-lg font-black">{branch.branchName}</CardTitle>
// // // //                       <BranchCodeBadge code={branch.branchCode || getBranchCode(branch.branchName || "")} />
// // // //                     </div>
// // // //                     <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
// // // //                       <MapPin className="w-3.5 h-3.5 shrink-0" />
// // // //                       {branch.location || "Location not set"}
// // // //                     </div>
// // // //                     {branch.manager && (
// // // //                       <div className="flex items-center gap-2 mt-1">
// // // //                         {(() => {
// // // //                           const mgr = employees.find(
// // // //                             e => `${e.firstName} ${e.lastName}` === branch.manager
// // // //                           );
// // // //                           return mgr ? (
// // // //                             <EmployeeAvatar
// // // //                               profilePicture={mgr.profilePicture}
// // // //                               firstName={mgr.firstName}
// // // //                               lastName={mgr.lastName}
// // // //                               className="w-5 h-5"
// // // //                             />
// // // //                           ) : null;
// // // //                         })()}
// // // //                         <p className="text-xs text-muted-foreground">
// // // //                           Manager: <span className="font-semibold text-foreground">{branch.manager}</span>
// // // //                         </p>
// // // //                       </div>
// // // //                     )}
// // // //                   </div>
// // // //                   <StatusBadge status={branch.status} />
// // // //                 </div>
// // // //               </CardHeader>
// // // //               <CardContent>
// // // //                 <div className="grid grid-cols-2 gap-3 mb-4">
// // // //                   <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // // //                     <div className="flex items-center gap-2 mb-1">
// // // //                       <Users className="w-4 h-4 text-primary" />
// // // //                       <span className="text-xs text-muted-foreground">Employees</span>
// // // //                     </div>
// // // //                     <p className="text-2xl font-black">{branch.totalEmployees || 0}</p>
// // // //                   </div>
// // // //                   <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // // //                     <div className="flex items-center gap-2 mb-1">
// // // //                       <Car className="w-4 h-4 text-teal-500" />
// // // //                       <span className="text-xs text-muted-foreground">Vehicles</span>
// // // //                     </div>
// // // //                     <p className="text-2xl font-black">{branch.totalVehicles || 0}</p>
// // // //                   </div>
// // // //                 </div>
                
// // // //                 {branch.phone && (
// // // //                   <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
// // // //                     <Phone className="w-3 h-3" />{branch.phone}
// // // //                   </div>
// // // //                 )}
// // // //                 {branch.email && (
// // // //                   <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
// // // //                     <Mail className="w-3 h-3" />{branch.email}
// // // //                   </div>
// // // //                 )}
                
// // // //                 <div className="flex gap-2">
// // // //                   <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewDetails(branch)}>
// // // //                     <Eye className="w-4 h-4 mr-1" />Details
// // // //                   </Button>
// // // //                   {canAdmin && (
// // // //                     <>
// // // //                       <Button variant="outline" size="sm" title="Manage employees" onClick={() => openManageEmployees(branch)}>
// // // //                         <Users className="w-4 h-4" />
// // // //                       </Button>
// // // //                       <Button variant="outline" size="sm" title="Manage vehicles" onClick={() => openManageVehicles(branch)}>
// // // //                         <Car className="w-4 h-4" />
// // // //                       </Button>
// // // //                       <Button variant="outline" size="sm" title="Edit" onClick={() => openEdit(branch)}>
// // // //                         <Edit className="w-4 h-4" />
// // // //                       </Button>
// // // //                       <Button
// // // //                         variant="outline" size="sm" title="Delete" disabled={processing || (branch.totalEmployees || 0) > 0}
// // // //                         onClick={() => handleDelete(branch.branchId, branch.branchName || "")}
// // // //                         className={branch.totalEmployees && branch.totalEmployees > 0 ? "opacity-50 cursor-not-allowed" : ""}
// // // //                       >
// // // //                         <Trash2 className="w-4 h-4 text-red-500" />
// // // //                       </Button>
// // // //                     </>
// // // //                   )}
// // // //                 </div>
// // // //                 {branch.totalEmployees === 0 && canAdmin && (
// // // //                   <p className="text-xs text-amber-600 mt-2 text-center">
// // // //                     ⚠️ This branch needs employees to remain active
// // // //                   </p>
// // // //                 )}
// // // //               </CardContent>
// // // //             </Card>
// // // //           )) : (
// // // //             <div className="col-span-full text-center py-16">
// // // //               <Building2 className="w-10 h-10 mx-auto mb-3 opacity-40" />
// // // //               <p className="text-muted-foreground font-medium">
// // // //                 {searchTerm ? "No branches match your search" : "No branches with employees found"}
// // // //               </p>
// // // //               {!searchTerm && canAdmin && employees.length > 0 && (
// // // //                 <Button 
// // // //                   onClick={() => setShowCreateDialog(true)} 
// // // //                   className="mt-4 bg-teal-600 hover:bg-teal-500"
// // // //                 >
// // // //                   <Plus className="w-4 h-4 mr-2" />Create First Branch
// // // //                 </Button>
// // // //               )}
// // // //               {!searchTerm && employees.length === 0 && (
// // // //                 <p className="text-sm text-muted-foreground mt-2">
// // // //                   You need to add employees first before creating branches.
// // // //                 </p>
// // // //               )}
// // // //             </div>
// // // //           )}
// // // //       </div>

// // // //       {/* Edit Dialog */}
// // // //       {canAdmin && (
// // // //         <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
// // // //           <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // // //             <DialogHeader>
// // // //               <DialogTitle className="flex items-center gap-2">
// // // //                 Edit Branch — {selectedBranch?.branchName}
// // // //               </DialogTitle>
// // // //             </DialogHeader>
// // // //             <form onSubmit={handleEdit} className="space-y-4 pt-2">
// // // //               <BranchFormFields isEdit />
// // // //               <Button type="submit" disabled={processing} className="w-full bg-teal-600 hover:bg-teal-500">
// // // //                 {processing ? "Saving…" : "Save Changes"}
// // // //               </Button>
// // // //             </form>
// // // //           </DialogContent>
// // // //         </Dialog>
// // // //       )}

// // // //       {/* Details Dialog */}
// // // //       <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
// // // //         <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
// // // //           <DialogHeader>
// // // //             <DialogTitle className="flex items-center gap-2">
// // // //               {selectedBranch?.branchName} — Details
// // // //             </DialogTitle>
// // // //           </DialogHeader>
// // // //           {selectedBranch && (
// // // //             <div className="space-y-5">
// // // //               <div className="grid grid-cols-2 gap-3">
// // // //                 <div className="p-3 rounded-xl bg-muted/40">
// // // //                   <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
// // // //                     <Users className="w-4 h-4" /><span className="text-xs">Employees</span>
// // // //                   </div>
// // // //                   <p className="text-2xl font-black">{selectedBranch.totalEmployees || 0}</p>
// // // //                 </div>
// // // //                 <div className="p-3 rounded-xl bg-muted/40">
// // // //                   <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
// // // //                     <Car className="w-4 h-4" /><span className="text-xs">Vehicles</span>
// // // //                   </div>
// // // //                   <p className="text-2xl font-black">{selectedBranch.totalVehicles || 0}</p>
// // // //                 </div>
// // // //               </div>
// // // //               <Button onClick={() => setShowDetailsDialog(false)} className="w-full bg-teal-600 hover:bg-teal-500">Close</Button>
// // // //             </div>
// // // //           )}
// // // //         </DialogContent>
// // // //       </Dialog>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Branches;



// // // // src/pages/Branches.tsx
// // // import React, { useState, useEffect, useCallback } from "react";
// // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // import { Button } from "@/components/ui/button";
// // // import { Badge } from "@/components/ui/badge";
// // // import { Input } from "@/components/ui/input";
// // // import { Label } from "@/components/ui/label";
// // // import { Textarea } from "@/components/ui/textarea";
// // // import {
// // //   Building2, Users, MapPin, Plus, Eye, Trash2,
// // //   X, Phone, Mail, Edit, CheckCircle2, XCircle, UserCheck,
// // //   Search, Hash, RefreshCw, AlertTriangle, UserPlus, UserMinus,
// // // } from "lucide-react";
// // // import {
// // //   Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
// // //   DialogDescription,
// // // } from "@/components/ui/dialog";
// // // import {
// // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // } from "@/components/ui/select";
// // // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // import branchService, {
// // //   Branch, BranchWithDetails, EmployeeDTO,
// // // } from "@/services/branchService";
// // // import employeeService, { Employee } from "@/services/employeeService";
// // // import { useAuth } from "@/contexts/AuthContext";
// // // import { useToast } from "@/hooks/use-toast";

// // // // ─── All RITCO Branches ───────────────────────────────────────────────────────
// // // const RITCO_BRANCHES_DATA = [
// // //   { name: "Nyabugogo Bus Park", code: "KGL-001", province: "Kigali City" },
// // //   { name: "Nyamirambo",         code: "KGL-002", province: "Kigali City" },
// // //   { name: "Nyanza–Kicukiro",    code: "KGL-003", province: "Kigali City" },
// // //   { name: "Musanze",            code: "NOR-001", province: "Northern Province" },
// // //   { name: "Gicumbi",            code: "NOR-002", province: "Northern Province" },
// // //   { name: "Base",               code: "NOR-003", province: "Northern Province" },
// // //   { name: "Mukamira",           code: "NOR-004", province: "Northern Province" },
// // //   { name: "Rubavu",             code: "WST-001", province: "Western Province" },
// // //   { name: "Karongi",            code: "WST-002", province: "Western Province" },
// // //   { name: "Ngororero",          code: "WST-003", province: "Western Province" },
// // //   { name: "Rusizi",             code: "WST-004", province: "Western Province" },
// // //   { name: "Nyamasheke",         code: "WST-005", province: "Western Province" },
// // //   { name: "Muhanga",            code: "STH-001", province: "Southern Province" },
// // //   { name: "Ruhango",            code: "STH-002", province: "Southern Province" },
// // //   { name: "Nyanza",             code: "STH-003", province: "Southern Province" },
// // //   { name: "Huye",               code: "STH-004", province: "Southern Province" },
// // //   { name: "Nyamagabe",          code: "STH-005", province: "Southern Province" },
// // //   { name: "Kamembe",            code: "STH-006", province: "Southern Province" },
// // //   { name: "Rwamagana",          code: "EST-001", province: "Eastern Province" },
// // //   { name: "Kayonza",            code: "EST-002", province: "Eastern Province" },
// // //   { name: "Kagitumba",          code: "EST-003", province: "Eastern Province" },
// // //   { name: "Nyagatare",          code: "EST-004", province: "Eastern Province" },
// // //   { name: "Rusumo",             code: "EST-005", province: "Eastern Province" },
// // // ];

// // // const PROVINCE_ICONS: Record<string, string> = {
// // //   "Kigali City":       "🏙️",
// // //   "Northern Province": "🌄",
// // //   "Western Province":  "🌊",
// // //   "Southern Province": "🌾",
// // //   "Eastern Province":  "🌅",
// // // };

// // // const PROVINCE_ORDER = [
// // //   "Kigali City",
// // //   "Northern Province",
// // //   "Western Province",
// // //   "Southern Province",
// // //   "Eastern Province",
// // // ];

// // // const BRANCHES_BY_PROVINCE: Record<string, typeof RITCO_BRANCHES_DATA> = {};
// // // RITCO_BRANCHES_DATA.forEach(branch => {
// // //   if (!BRANCHES_BY_PROVINCE[branch.province]) BRANCHES_BY_PROVINCE[branch.province] = [];
// // //   BRANCHES_BY_PROVINCE[branch.province].push(branch);
// // // });

// // // const getProvince    = (n: string) => RITCO_BRANCHES_DATA.find(b => b.name === n)?.province || "Other";
// // // const getBranchCode  = (n: string) => RITCO_BRANCHES_DATA.find(b => b.name === n)?.code || "";

// // // // ─── Small helpers ────────────────────────────────────────────────────────────
// // // const BranchCodeBadge = ({ code }: { code: string }) => (
// // //   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-mono font-semibold tracking-wide">
// // //     <Hash className="w-2.5 h-2.5" />{code}
// // //   </span>
// // // );

// // // const StatusBadge = ({ status = "Active" }: { status?: string }) => (
// // //   <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
// // //     status === "Active"
// // //       ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
// // //       : "bg-slate-100 text-slate-600"
// // //   }`}>
// // //     {status === "Active" ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
// // //     {status}
// // //   </span>
// // // );

// // // const EmployeeAvatar = ({
// // //   profilePicture, firstName, lastName, className = "w-8 h-8",
// // // }: { profilePicture?: string | null; firstName?: string; lastName?: string; className?: string }) => {
// // //   const src = profilePicture
// // //     ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
// // //     : null;
// // //   return (
// // //     <Avatar className={className}>
// // //       {src && <AvatarImage src={src} className="object-cover" />}
// // //       <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-xs font-semibold">
// // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // //       </AvatarFallback>
// // //     </Avatar>
// // //   );
// // // };

// // // // ─── Manager Picker ───────────────────────────────────────────────────────────
// // // const ManagerPicker: React.FC<{
// // //   employees: Employee[]; selectedId: string; selectedName: string;
// // //   onSelect: (id: string, name: string) => void;
// // // }> = ({ employees, selectedId, selectedName, onSelect }) => {
// // //   const [open, setOpen] = useState(false);
// // //   const [query, setQuery] = useState("");
// // //   const filtered = employees.filter(emp =>
// // //     `${emp.firstName} ${emp.lastName} ${emp.jobTitle ?? ""} ${emp.department ?? ""}`.toLowerCase().includes(query.toLowerCase())
// // //   );
// // //   const selected = selectedId ? employees.find(e => String(e.employeeId) === selectedId) : null;
// // //   return (
// // //     <Dialog open={open} onOpenChange={setOpen}>
// // //       <DialogTrigger asChild>
// // //         <button type="button" className="w-full flex items-center gap-3 px-3 py-2 rounded-md border border-input bg-background text-sm hover:bg-muted/50 transition-colors text-left">
// // //           {selected ? (
// // //             <>
// // //               <EmployeeAvatar profilePicture={selected.profilePicture} firstName={selected.firstName} lastName={selected.lastName} className="w-7 h-7 shrink-0" />
// // //               <div className="flex-1 min-w-0">
// // //                 <p className="font-medium truncate">{selected.firstName} {selected.lastName}</p>
// // //                 {selected.jobTitle && <p className="text-xs text-muted-foreground truncate">{selected.jobTitle}</p>}
// // //               </div>
// // //               <span role="button" onClick={e => { e.stopPropagation(); onSelect("", ""); }} className="ml-auto text-muted-foreground hover:text-foreground"><X className="w-3.5 h-3.5" /></span>
// // //             </>
// // //           ) : (
// // //             <><UserCheck className="w-4 h-4 text-muted-foreground shrink-0" /><span className="text-muted-foreground">{selectedName || "Select from existing employees…"}</span></>
// // //           )}
// // //         </button>
// // //       </DialogTrigger>
// // //       <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden">
// // //         <DialogHeader className="px-4 pt-4 pb-3 border-b">
// // //           <DialogTitle className="text-sm font-semibold">Select Branch Manager</DialogTitle>
// // //         </DialogHeader>
// // //         <div className="px-3 py-2 border-b">
// // //           <div className="relative">
// // //             <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
// // //             <Input autoFocus placeholder="Search…" value={query} onChange={e => setQuery(e.target.value)} className="pl-8 h-8 text-sm" />
// // //           </div>
// // //         </div>
// // //         <div className="max-h-72 overflow-y-auto py-1">
// // //           {filtered.length === 0 ? (
// // //             <p className="text-sm text-muted-foreground text-center py-6">No employees found.</p>
// // //           ) : filtered.map(emp => (
// // //             <button key={emp.employeeId} type="button" onClick={() => { onSelect(String(emp.employeeId), `${emp.firstName} ${emp.lastName}`); setOpen(false); setQuery(""); }}
// // //               className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted/60 transition-colors ${String(emp.employeeId) === selectedId ? "bg-primary/5" : ""}`}>
// // //               <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} className="w-8 h-8 shrink-0" />
// // //               <div className="flex-1 min-w-0">
// // //                 <p className="text-sm font-medium truncate">{emp.firstName} {emp.lastName}</p>
// // //                 <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
// // //               </div>
// // //               {String(emp.employeeId) === selectedId && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
// // //             </button>
// // //           ))}
// // //         </div>
// // //         <div className="px-4 py-2.5 border-t bg-muted/30">
// // //           <p className="text-xs text-muted-foreground flex items-center gap-1.5"><Mail className="w-3 h-3" />A notification email will be sent to the selected manager.</p>
// // //         </div>
// // //       </DialogContent>
// // //     </Dialog>
// // //   );
// // // };

// // // const emptyForm = {
// // //   branchName: "", location: "", manager: "", managerId: "",
// // //   phone: "", email: "", status: "Active", reportsOrNotes: "",
// // // };

// // // // ─── Main Component ───────────────────────────────────────────────────────────
// // // const Branches = () => {
// // //   const { user } = useAuth();
// // //   const { toast } = useToast();
// // //   const [branches, setBranches]         = useState<Branch[]>([]);
// // //   const [employees, setEmployees]       = useState<Employee[]>([]);
// // //   const [loading, setLoading]           = useState(true);
// // //   const [searchTerm, setSearchTerm]     = useState("");
// // //   const [showCreateDialog, setShowCreateDialog] = useState(false);
// // //   const [showEditDialog, setShowEditDialog]     = useState(false);
// // //   const [showDetailsDialog, setShowDetailsDialog] = useState(false);
// // //   const [showEmpDialog, setShowEmpDialog]       = useState(false);
// // //   const [selectedBranch, setSelectedBranch]     = useState<BranchWithDetails | null>(null);
// // //   const [availableEmployees, setAvailableEmployees] = useState<EmployeeDTO[]>([]);
// // //   const [processing, setProcessing]     = useState(false);
// // //   const [formData, setFormData]         = useState({ ...emptyForm });
// // //   const canAdmin = user?.role === "admin";

// // //   // ─── Fetch ──────────────────────────────────────────────────────────────────
// // //   const fetchBranchesData = useCallback(async () => {
// // //     try {
// // //       setLoading(true);
// // //       let branchData: Branch[] = [];
// // //       let empData: Employee[] = [];
// // //       try {
// // //         branchData = await branchService.getAllBranches();
// // //       } catch {
// // //         branchData = [
// // //           { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
// // //           { branchId: 30004, branchName: "Nyamirambo",         branchCode: "KGL-002", location: "Kigali City", status: "Active" },
// // //           { branchId: 1,     branchName: "Musanze",            branchCode: "NOR-001", location: "Northern Province", status: "Active" },
// // //           { branchId: 2,     branchName: "Rubavu",             branchCode: "WST-001", location: "Western Province",  status: "Active" },
// // //         ];
// // //       }
// // //       try { empData = await employeeService.getAllEmployees(); } catch { empData = []; }

// // //       const countByBranch = empData.reduce((acc, emp) => {
// // //         if (emp.branchId) acc[emp.branchId] = (acc[emp.branchId] || 0) + 1;
// // //         return acc;
// // //       }, {} as Record<number, number>);

// // //       setBranches(branchData.map(b => ({ ...b, totalEmployees: countByBranch[b.branchId || 0] || 0 })));
// // //       setEmployees(empData);
// // //     } catch (err: any) {
// // //       toast({ title: "Error", description: err.message || "Failed to load data", variant: "destructive" });
// // //     } finally { setLoading(false); }
// // //   }, [toast]);

// // //   useEffect(() => { fetchBranchesData(); }, [fetchBranchesData]);

// // //   // ─── Helpers ─────────────────────────────────────────────────────────────────
// // //   const handleManagerSelect = (managerId: string, managerName: string) => {
// // //     setFormData(f => ({ ...f, managerId, manager: managerName }));
// // //   };

// // //   // ─── CRUD ────────────────────────────────────────────────────────────────────
// // //   const handleCreate = async (e: React.FormEvent) => {
// // //     e.preventDefault();
// // //     if (!formData.branchName) { toast({ title: "Required", description: "Select a branch name", variant: "destructive" }); return; }
// // //     if (employees.length === 0) { toast({ title: "Cannot Create Branch", description: "Add employees first.", variant: "destructive" }); return; }
// // //     try {
// // //       setProcessing(true);
// // //       const newBranch = await branchService.createBranch({
// // //         branchName: formData.branchName, branchCode: getBranchCode(formData.branchName),
// // //         location: formData.location, manager: formData.manager,
// // //         phone: formData.phone, email: formData.email,
// // //         status: formData.status, reportsOrNotes: formData.reportsOrNotes,
// // //       });
// // //       toast({ title: "Branch Created", description: `${formData.branchName} added successfully.` });
// // //       setFormData({ ...emptyForm });
// // //       setShowCreateDialog(false);
// // //       await fetchBranchesData();
// // //       if (newBranch.branchId) {
// // //         const details = await branchService.getBranchDetails(newBranch.branchId);
// // //         setSelectedBranch(details);
// // //         const empList = await branchService.getAvailableEmployees();
// // //         setAvailableEmployees(empList);
// // //         setShowEmpDialog(true);
// // //       }
// // //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// // //     finally { setProcessing(false); }
// // //   };

// // //   const openEdit = (branch: Branch) => {
// // //     setFormData({ branchName: branch.branchName || "", location: branch.location || "", manager: branch.manager || "", managerId: "", phone: branch.phone || "", email: branch.email || "", status: branch.status || "Active", reportsOrNotes: (branch as any).reportsOrNotes || "" });
// // //     setSelectedBranch(branch as BranchWithDetails);
// // //     setShowEditDialog(true);
// // //   };

// // //   const handleEdit = async (e: React.FormEvent) => {
// // //     e.preventDefault();
// // //     if (!selectedBranch?.branchId) return;
// // //     try {
// // //       setProcessing(true);
// // //       await branchService.updateBranch(selectedBranch.branchId, {
// // //         branchName: formData.branchName, branchCode: getBranchCode(formData.branchName) || selectedBranch.branchCode,
// // //         location: formData.location, manager: formData.manager,
// // //         phone: formData.phone, email: formData.email,
// // //         status: formData.status, reportsOrNotes: formData.reportsOrNotes,
// // //       });
// // //       toast({ title: "Branch updated" });
// // //       setShowEditDialog(false);
// // //       await fetchBranchesData();
// // //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// // //     finally { setProcessing(false); }
// // //   };

// // //   const handleDelete = async (branchId: number | undefined, name: string) => {
// // //     if (!branchId) return;
// // //     const branch = branches.find(b => b.branchId === branchId);
// // //     if (branch && (branch.totalEmployees || 0) > 0) {
// // //       toast({ title: "Cannot Delete", description: `Reassign the ${branch.totalEmployees} employee(s) first.`, variant: "destructive" }); return;
// // //     }
// // //     if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
// // //     try {
// // //       setProcessing(true);
// // //       await branchService.deleteBranch(branchId);
// // //       toast({ title: "Deleted", description: `${name} removed.` });
// // //       await fetchBranchesData();
// // //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// // //     finally { setProcessing(false); }
// // //   };

// // //   // ─── Open Details (with employee list) ───────────────────────────────────────
// // //   const handleViewDetails = async (branch: Branch) => {
// // //     if (!branch.branchId) return;
// // //     try {
// // //       const details = await branchService.getBranchDetails(branch.branchId);
// // //       setSelectedBranch(details);
// // //       setShowDetailsDialog(true);
// // //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// // //   };

// // //   // ─── Open Manage Employees (assign/unassign) ──────────────────────────────────
// // //   const openManageEmployees = async (branch: Branch) => {
// // //     if (!branch.branchId) return;
// // //     try {
// // //       const [empList, details] = await Promise.all([
// // //         branchService.getAvailableEmployees(),
// // //         branchService.getBranchDetails(branch.branchId),
// // //       ]);
// // //       setAvailableEmployees(empList);
// // //       setSelectedBranch(details);
// // //       setShowEmpDialog(true);
// // //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// // //   };

// // //   const handleAssignEmployee = async (employeeId: number | undefined) => {
// // //     if (!selectedBranch?.branchId || !employeeId) return;
// // //     try {
// // //       setProcessing(true);
// // //       await branchService.assignEmployeeToBranch(selectedBranch.branchId, employeeId);
// // //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// // //       setSelectedBranch(updated);
// // //       setAvailableEmployees(prev => prev.filter(e => e.employeeId !== employeeId));
// // //       await fetchBranchesData();
// // //       toast({ title: "Employee assigned" });
// // //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// // //     finally { setProcessing(false); }
// // //   };

// // //   const handleUnassignEmployee = async (employeeId: number | undefined) => {
// // //     if (!selectedBranch?.branchId || !employeeId) return;
// // //     try {
// // //       setProcessing(true);
// // //       await branchService.unassignEmployeeFromBranch(selectedBranch.branchId, employeeId);
// // //       const [updated, empList] = await Promise.all([
// // //         branchService.getBranchDetails(selectedBranch.branchId),
// // //         branchService.getAvailableEmployees(),
// // //       ]);
// // //       setSelectedBranch(updated);
// // //       setAvailableEmployees(empList);
// // //       await fetchBranchesData();
// // //       toast({ title: "Employee removed from branch" });
// // //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// // //     finally { setProcessing(false); }
// // //   };

// // //   // ─── Derived ─────────────────────────────────────────────────────────────────
// // //   const emptyBranches = branches.filter(b => (b.totalEmployees || 0) === 0);
// // //   const filtered = branches.filter(b =>
// // //     b.branchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // //     b.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // //     b.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // //     (b.branchCode || "").toLowerCase().includes(searchTerm.toLowerCase())
// // //   );

// // //   // ─── Form sub-components ──────────────────────────────────────────────────────
// // //   const BranchNameSelect = ({ isEdit = false }: { isEdit?: boolean }) =>
// // //     isEdit ? (
// // //       <Input value={formData.branchName} onChange={e => setFormData(f => ({ ...f, branchName: e.target.value }))} />
// // //     ) : (
// // //       <Select value={formData.branchName} onValueChange={n => setFormData(f => ({ ...f, branchName: n, location: getProvince(n) }))}>
// // //         <SelectTrigger><SelectValue placeholder="Choose a branch…" /></SelectTrigger>
// // //         <SelectContent className="max-h-72">
// // //           {PROVINCE_ORDER.map(province => {
// // //             const list = BRANCHES_BY_PROVINCE[province];
// // //             if (!list?.length) return null;
// // //             return (
// // //               <React.Fragment key={province}>
// // //                 <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/60 flex items-center gap-1.5 sticky top-0 z-10">
// // //                   <span>{PROVINCE_ICONS[province]}</span><span>{province}</span>
// // //                 </div>
// // //                 {list.map(branch => (
// // //                   <SelectItem key={branch.name} value={branch.name} className="pl-6">
// // //                     <span className="flex items-center gap-2">{branch.name}<BranchCodeBadge code={branch.code} /></span>
// // //                   </SelectItem>
// // //                 ))}
// // //               </React.Fragment>
// // //             );
// // //           })}
// // //         </SelectContent>
// // //       </Select>
// // //     );

// // //   const BranchFormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
// // //     <div className="space-y-4">
// // //       <div className="space-y-1.5"><Label>{isEdit ? "Branch Name" : "Select RITCO Branch *"}</Label><BranchNameSelect isEdit={isEdit} /></div>
// // //       {formData.branchName && (
// // //         <div className="space-y-1.5">
// // //           <Label>Branch Code</Label>
// // //           <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-input bg-muted/40">
// // //             <Hash className="w-4 h-4 text-blue-500 shrink-0" />
// // //             <BranchCodeBadge code={getBranchCode(formData.branchName)} />
// // //             <span className="text-xs text-muted-foreground ml-1">(auto-assigned)</span>
// // //           </div>
// // //         </div>
// // //       )}
// // //       <div className="space-y-1.5">
// // //         <Label>Province / Location</Label>
// // //         <Input value={formData.location} readOnly={!isEdit} onChange={e => setFormData(f => ({ ...f, location: e.target.value }))} className={!isEdit ? "bg-muted text-muted-foreground" : ""} placeholder="Province" />
// // //       </div>
// // //       <div className="space-y-1.5">
// // //         <Label className="flex items-center gap-1.5"><UserCheck className="w-4 h-4 text-primary" />Branch Manager</Label>
// // //         <ManagerPicker employees={employees} selectedId={formData.managerId} selectedName={formData.manager} onSelect={handleManagerSelect} />
// // //         <p className="text-xs text-muted-foreground">A notification email will be sent on save.</p>
// // //       </div>
// // //       <div className="grid grid-cols-2 gap-4">
// // //         <div className="space-y-1.5"><Label>Phone</Label><Input placeholder="+250…" value={formData.phone} onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))} /></div>
// // //         <div className="space-y-1.5"><Label>Email</Label><Input type="email" placeholder="branch@ritco.rw" value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} /></div>
// // //       </div>
// // //       <div className="space-y-1.5">
// // //         <Label>Status</Label>
// // //         <Select value={formData.status} onValueChange={val => setFormData(f => ({ ...f, status: val }))}>
// // //           <SelectTrigger><SelectValue /></SelectTrigger>
// // //           <SelectContent><SelectItem value="Active">Active</SelectItem><SelectItem value="Inactive">Inactive</SelectItem></SelectContent>
// // //         </Select>
// // //       </div>
// // //       <div className="space-y-1.5"><Label>Notes / Reports</Label><Textarea placeholder="Any additional notes…" rows={2} value={formData.reportsOrNotes} onChange={e => setFormData(f => ({ ...f, reportsOrNotes: e.target.value }))} /></div>
// // //       {!isEdit && employees.length === 0 && (
// // //         <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
// // //           <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
// // //           <p className="text-xs text-amber-700">No employees exist. Please add employees first.</p>
// // //         </div>
// // //       )}
// // //     </div>
// // //   );

// // //   if (loading) return (
// // //     <div className="flex items-center justify-center h-96">
// // //       <div className="text-center space-y-3">
// // //         <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
// // //         <p className="text-muted-foreground text-sm">Loading branches…</p>
// // //       </div>
// // //     </div>
// // //   );

// // //   return (
// // //     <div className="space-y-6 p-1 animate-fade-in">

// // //       {/* Header */}
// // //       <div className="flex items-center justify-between flex-wrap gap-3">
// // //         <div>
// // //           <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
// // //             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
// // //               <Building2 className="w-4 h-4 text-white" />
// // //             </div>
// // //             Branches
// // //           </h1>
// // //           <p className="text-muted-foreground mt-1 text-sm">Manage RITCO branches across Rwanda</p>
// // //         </div>
// // //         <div className="flex gap-2">
// // //           {canAdmin && (
// // //             <Button variant="outline" size="sm" onClick={fetchBranchesData} disabled={loading}>
// // //               <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />Refresh
// // //             </Button>
// // //           )}
// // //           {canAdmin && (
// // //             <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
// // //               <DialogTrigger asChild>
// // //                 <Button className="bg-[#1a56a0] hover:bg-[#174a8f] shadow-lg shadow-[#1a56a0]/20" disabled={employees.length === 0}>
// // //                   <Plus className="w-4 h-4 mr-2" />Add Branch
                  
// // //                 </Button>
// // //               </DialogTrigger>
// // //               <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // //                 <DialogHeader>
// // //                   <DialogTitle>Create New Branch</DialogTitle>
// // //                   <DialogDescription>Branches can only be created when employees exist.</DialogDescription>
// // //                 </DialogHeader>
// // //                 <form onSubmit={handleCreate} className="space-y-4 pt-2">
// // //                   <BranchFormFields />
// // //                   <Button type="submit" disabled={processing || !formData.branchName || employees.length === 0} className="w-full bg-blue-600 hover:bg-blue-700">
// // //                     {processing ? "Creating…" : "Create Branch"}
// // //                   </Button>
// // //                 </form>
// // //               </DialogContent>
// // //             </Dialog>
// // //           )}
// // //         </div>
// // //       </div>

// // //       {/* Warning banner */}
// // //       {emptyBranches.length > 0 && (
// // //         <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
// // //           <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
// // //           <div className="flex-1">
// // //             <p className="text-sm font-semibold text-amber-800">Branches Without Employees</p>
// // //             <p className="text-xs text-amber-700">{emptyBranches.map(b => b.branchName).join(", ")} — hidden from main view until employees are assigned.</p>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Search */}
// // //       <div className="flex gap-2">
// // //         <div className="relative flex-1">
// // //           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// // //           <Input placeholder="Search by name, location, manager, or code…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-9" />
// // //         </div>
// // //         {searchTerm && <Button variant="outline" onClick={() => setSearchTerm("")} className="px-3"><X className="w-4 h-4" /></Button>}
// // //       </div>

// // //       {/* Branch Cards — only branches with employees */}
// // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // //         {filtered.filter(b => (b.totalEmployees || 0) > 0).length > 0 ? (
// // //           filtered.filter(b => (b.totalEmployees || 0) > 0).map(branch => (
// // //             <Card key={branch.branchId} className="border-border/40 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 bg-white dark:bg-slate-900">
// // //               <CardHeader className="pb-3">
// // //                 <div className="flex items-start justify-between">
// // //                   <div className="space-y-1 flex-1">
// // //                     <div className="flex items-center gap-2 flex-wrap">
// // //                       <CardTitle className="text-lg font-black">{branch.branchName}</CardTitle>
// // //                       <BranchCodeBadge code={branch.branchCode || getBranchCode(branch.branchName || "")} />
// // //                     </div>
// // //                     <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
// // //                       <MapPin className="w-3.5 h-3.5 shrink-0" />{branch.location || "Location not set"}
// // //                     </div>
// // //                     {branch.manager && (
// // //                       <div className="flex items-center gap-2 mt-1">
// // //                         {(() => {
// // //                           const mgr = employees.find(e => `${e.firstName} ${e.lastName}` === branch.manager);
// // //                           return mgr ? <EmployeeAvatar profilePicture={mgr.profilePicture} firstName={mgr.firstName} lastName={mgr.lastName} className="w-5 h-5" /> : null;
// // //                         })()}
// // //                         <p className="text-xs text-muted-foreground">Manager: <span className="font-semibold text-foreground">{branch.manager}</span></p>
// // //                       </div>
// // //                     )}
// // //                   </div>
// // //                   <StatusBadge status={branch.status} />
// // //                 </div>
// // //               </CardHeader>

// // //               <CardContent>
// // //                 {/* Employee count stat */}
// // //                 <div className="p-3 rounded-xl bg-muted/40 border border-border/30 mb-4">
// // //                   <div className="flex items-center gap-2 mb-1">
// // //                     <Users className="w-4 h-4 text-blue-600" />
// // //                     <span className="text-xs text-muted-foreground">Employees</span>
// // //                   </div>
// // //                   <p className="text-2xl font-black">{branch.totalEmployees || 0}</p>
// // //                 </div>

// // //                 {branch.phone && (
// // //                   <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
// // //                     <Phone className="w-3 h-3" />{branch.phone}
// // //                   </div>
// // //                 )}
// // //                 {branch.email && (
// // //                   <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
// // //                     <Mail className="w-3 h-3" />{branch.email}
// // //                   </div>
// // //                 )}

// // //                 {/* Action buttons */}
// // //                 <div className="flex gap-2">
// // //                   {/* Details — shows branch info + employee list */}
// // //                   <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewDetails(branch)}>
// // //                     <Eye className="w-4 h-4 mr-1" />Details
// // //                   </Button>
// // //                   {canAdmin && (
// // //                     <>
// // //                       {/* Manage Employees */}
// // //                       <Button variant="outline" size="sm" title="Manage employees" onClick={() => openManageEmployees(branch)}>
// // //                         <Users className="w-4 h-4" />
// // //                       </Button>
// // //                       {/* Edit */}
// // //                       <Button variant="outline" size="sm" title="Edit branch" onClick={() => openEdit(branch)}>
// // //                         <Edit className="w-4 h-4" />
// // //                       </Button>
// // //                       {/* Delete — disabled if has employees */}
// // //                       <Button variant="outline" size="sm" title="Delete branch"
// // //                         disabled={processing || (branch.totalEmployees || 0) > 0}
// // //                         onClick={() => handleDelete(branch.branchId, branch.branchName || "")}
// // //                         className={(branch.totalEmployees || 0) > 0 ? "opacity-40 cursor-not-allowed" : "hover:bg-red-50 hover:text-red-600 hover:border-red-200"}>
// // //                         <Trash2 className="w-4 h-4 text-red-500" />
// // //                       </Button>
// // //                     </>
// // //                   )}
// // //                 </div>
// // //               </CardContent>
// // //             </Card>
// // //           ))
// // //         ) : (
// // //           <div className="col-span-full text-center py-16">
// // //             <Building2 className="w-10 h-10 mx-auto mb-3 opacity-40" />
// // //             <p className="text-muted-foreground font-medium">
// // //               {searchTerm ? "No branches match your search" : "No branches with employees found"}
// // //             </p>
// // //             {!searchTerm && canAdmin && employees.length > 0 && (
// // //               <Button onClick={() => setShowCreateDialog(true)} className="mt-4 bg-blue-600 hover:bg-blue-700">
// // //                 <Plus className="w-4 h-4 mr-2" />Create First Branch
// // //               </Button>
// // //             )}
// // //             {!searchTerm && employees.length === 0 && (
// // //               <p className="text-sm text-muted-foreground mt-2">Add employees first before creating branches.</p>
// // //             )}
// // //           </div>
// // //         )}
// // //       </div>

// // //       {/* ── Details Dialog ─────────────────────────────────────────────────── */}
// // //       <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
// // //         <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
// // //           <DialogHeader>
// // //             <DialogTitle className="flex items-center gap-2">
// // //               <Building2 className="w-5 h-5 text-blue-600" />
// // //               {selectedBranch?.branchName}
// // //               {selectedBranch?.branchCode && <BranchCodeBadge code={selectedBranch.branchCode} />}
// // //             </DialogTitle>
// // //             <DialogDescription className="flex items-center gap-1.5">
// // //               <MapPin className="w-3.5 h-3.5" />{selectedBranch?.location}
// // //             </DialogDescription>
// // //           </DialogHeader>

// // //           {selectedBranch && (
// // //             <div className="space-y-5 pt-2">
// // //               {/* Info grid */}
// // //               <div className="grid grid-cols-2 gap-3 text-sm">
// // //                 <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // //                   <p className="text-xs text-muted-foreground mb-1">Status</p>
// // //                   <StatusBadge status={selectedBranch.status} />
// // //                 </div>
// // //                 <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // //                   <p className="text-xs text-muted-foreground mb-1">Total Employees</p>
// // //                   <p className="text-2xl font-black text-blue-600">{selectedBranch.totalEmployees || 0}</p>
// // //                 </div>
// // //                 {selectedBranch.manager && (
// // //                   <div className="p-3 rounded-xl bg-muted/40 border border-border/30 col-span-2">
// // //                     <p className="text-xs text-muted-foreground mb-1">Branch Manager</p>
// // //                     <div className="flex items-center gap-2">
// // //                       {(() => {
// // //                         const mgr = employees.find(e => `${e.firstName} ${e.lastName}` === selectedBranch.manager);
// // //                         return mgr ? <EmployeeAvatar profilePicture={mgr.profilePicture} firstName={mgr.firstName} lastName={mgr.lastName} className="w-7 h-7" /> : null;
// // //                       })()}
// // //                       <p className="font-semibold">{selectedBranch.manager}</p>
// // //                     </div>
// // //                   </div>
// // //                 )}
// // //                 {selectedBranch.phone && (
// // //                   <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // //                     <p className="text-xs text-muted-foreground mb-1">Phone</p>
// // //                     <p className="font-medium flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />{selectedBranch.phone}</p>
// // //                   </div>
// // //                 )}
// // //                 {selectedBranch.email && (
// // //                   <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // //                     <p className="text-xs text-muted-foreground mb-1">Email</p>
// // //                     <p className="font-medium flex items-center gap-1.5 truncate"><Mail className="w-3.5 h-3.5 shrink-0" />{selectedBranch.email}</p>
// // //                   </div>
// // //                 )}
// // //               </div>

// // //               {/* Employees in this branch */}
// // //               <div>
// // //                 <h3 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
// // //                   <Users className="w-4 h-4 text-blue-600" />
// // //                   Employees in this Branch
// // //                   <Badge variant="secondary">{(selectedBranch as any).employees?.length || employees.filter(e => e.branchId === selectedBranch.branchId).length}</Badge>
// // //                 </h3>
// // //                 <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
// // //                   {((): Employee[] => {
// // //                     const branchEmps: Employee[] = (selectedBranch as any).employees?.length
// // //                       ? (selectedBranch as any).employees
// // //                       : employees.filter(e => e.branchId === selectedBranch.branchId);
// // //                     return branchEmps;
// // //                   })().length > 0 ? (
// // //                     ((): Employee[] => {
// // //                       return (selectedBranch as any).employees?.length
// // //                         ? (selectedBranch as any).employees
// // //                         : employees.filter(e => e.branchId === selectedBranch.branchId);
// // //                     })().map(emp => (
// // //                       <div key={emp.employeeId} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border/20 hover:bg-muted/50 transition-colors">
// // //                         <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} className="w-9 h-9 shrink-0" />
// // //                         <div className="flex-1 min-w-0">
// // //                           <p className="font-semibold text-sm truncate">{emp.firstName} {emp.lastName}</p>
// // //                           <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
// // //                         </div>
// // //                         {emp.status && (
// // //                           <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
// // //                             emp.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
// // //                           }`}>{emp.status}</span>
// // //                         )}
// // //                       </div>
// // //                     ))
// // //                   ) : (
// // //                     <div className="text-center py-8 text-muted-foreground">
// // //                       <Users className="w-8 h-8 mx-auto mb-2 opacity-30" />
// // //                       <p className="text-sm">No employees assigned yet</p>
// // //                     </div>
// // //                   )}
// // //                 </div>
// // //               </div>

// // //               {(selectedBranch as any).reportsOrNotes && (
// // //                 <div className="p-3 rounded-xl bg-muted/40 border border-border/30">
// // //                   <p className="text-xs text-muted-foreground mb-1">Notes</p>
// // //                   <p className="text-sm">{(selectedBranch as any).reportsOrNotes}</p>
// // //                 </div>
// // //               )}

// // //               <Button onClick={() => setShowDetailsDialog(false)} className="w-full bg-blue-600 hover:bg-blue-700">Close</Button>
// // //             </div>
// // //           )}
// // //         </DialogContent>
// // //       </Dialog>

// // //       {/* ── Manage Employees Dialog ────────────────────────────────────────── */}
// // //       <Dialog open={showEmpDialog} onOpenChange={setShowEmpDialog}>
// // //         <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
// // //           <DialogHeader>
// // //             <DialogTitle className="flex items-center gap-2">
// // //               <Users className="w-5 h-5 text-blue-600" />
// // //               Manage Employees — {selectedBranch?.branchName}
// // //             </DialogTitle>
// // //             <DialogDescription>Assign or remove employees from this branch.</DialogDescription>
// // //           </DialogHeader>

// // //           <Tabs defaultValue="assigned" className="mt-2">
// // //             <TabsList className="w-full">
// // //               <TabsTrigger value="assigned" className="flex-1">
// // //                 Assigned <Badge variant="secondary" className="ml-2">{(selectedBranch as any)?.employees?.length ?? 0}</Badge>
// // //               </TabsTrigger>
// // //               <TabsTrigger value="available" className="flex-1">
// // //                 Available <Badge variant="secondary" className="ml-2">{availableEmployees.length}</Badge>
// // //               </TabsTrigger>
// // //             </TabsList>

// // //             {/* Assigned employees */}
// // //             <TabsContent value="assigned" className="mt-4">
// // //               <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
// // //                 {((selectedBranch as any)?.employees?.length ?? 0) > 0 ? (
// // //                   (selectedBranch as any).employees.map((emp: EmployeeDTO) => (
// // //                     <div key={emp.employeeId} className="flex items-center gap-3 p-3 rounded-xl border border-border/30 bg-white dark:bg-slate-900 hover:bg-muted/30 transition-colors">
// // //                       <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
// // //                         {emp.firstName?.charAt(0)}{emp.lastName?.charAt(0)}
// // //                       </div>
// // //                       <div className="flex-1 min-w-0">
// // //                         <p className="font-semibold text-sm truncate">{emp.firstName} {emp.lastName}</p>
// // //                         <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
// // //                       </div>
// // //                       {canAdmin && (
// // //                         <Button variant="outline" size="sm" onClick={() => handleUnassignEmployee(emp.employeeId)} disabled={processing}
// // //                           className="shrink-0 text-red-500 hover:bg-red-50 hover:border-red-200">
// // //                           <UserMinus className="w-3.5 h-3.5 mr-1" />Remove
// // //                         </Button>
// // //                       )}
// // //                     </div>
// // //                   ))
// // //                 ) : (
// // //                   <div className="text-center py-12 text-muted-foreground">
// // //                     <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
// // //                     <p className="text-sm">No employees assigned to this branch yet.</p>
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             </TabsContent>

// // //             {/* Available employees */}
// // //             <TabsContent value="available" className="mt-4">
// // //               <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
// // //                 {availableEmployees.length > 0 ? (
// // //                   availableEmployees.map(emp => (
// // //                     <div key={emp.employeeId} className="flex items-center gap-3 p-3 rounded-xl border border-border/30 bg-white dark:bg-slate-900 hover:bg-muted/30 transition-colors">
// // //                       <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-400 to-slate-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
// // //                         {emp.firstName?.charAt(0)}{emp.lastName?.charAt(0)}
// // //                       </div>
// // //                       <div className="flex-1 min-w-0">
// // //                         <p className="font-semibold text-sm truncate">{emp.firstName} {emp.lastName}</p>
// // //                         <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
// // //                       </div>
// // //                       {canAdmin && (
// // //                         <Button size="sm" onClick={() => handleAssignEmployee(emp.employeeId)} disabled={processing}
// // //                           className="shrink-0 bg-blue-600 hover:bg-blue-700 text-white">
// // //                           <UserPlus className="w-3.5 h-3.5 mr-1" />Assign
// // //                         </Button>
// // //                       )}
// // //                     </div>
// // //                   ))
// // //                 ) : (
// // //                   <div className="text-center py-12 text-muted-foreground">
// // //                     <UserCheck className="w-10 h-10 mx-auto mb-3 opacity-30" />
// // //                     <p className="text-sm">All employees are already assigned.</p>
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             </TabsContent>
// // //           </Tabs>
// // //         </DialogContent>
// // //       </Dialog>

// // //       {/* ── Edit Dialog ────────────────────────────────────────────────────── */}
// // //       {canAdmin && (
// // //         <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
// // //           <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
// // //             <DialogHeader>
// // //               <DialogTitle>Edit Branch — {selectedBranch?.branchName}</DialogTitle>
// // //             </DialogHeader>
// // //             <form onSubmit={handleEdit} className="space-y-4 pt-2">
// // //               <BranchFormFields isEdit />
// // //               <Button type="submit" disabled={processing} className="w-full bg-blue-600 hover:bg-blue-700">
// // //                 {processing ? "Saving…" : "Save Changes"}
// // //               </Button>
// // //             </form>
// // //           </DialogContent>
// // //         </Dialog>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default Branches;


// // // src/pages/Branches.tsx
// // import React, { useState, useEffect, useCallback } from "react";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Button } from "@/components/ui/button";
// // import { Badge } from "@/components/ui/badge";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { Textarea } from "@/components/ui/textarea";
// // import {
// //   Building2, Users, MapPin, Plus, Eye, Trash2,
// //   X, Phone, Mail, Edit, CheckCircle2, XCircle, UserCheck,
// //   Search, Hash, RefreshCw, AlertTriangle, UserPlus, UserMinus,
// //   ChevronRight, Briefcase, Calendar, CreditCard, Home,
// //   Award, Star, Shield, Clock, FileText, User as UserIcon,
// //   Mail as MailIcon, Phone as PhoneIcon, MapPin as MapPinIcon,
// //   CalendarDays, DollarSign, BadgeCheck,
// // } from "lucide-react";
// // import {
// //   Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
// //   DialogDescription,
// // } from "@/components/ui/dialog";
// // import {
// //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // } from "@/components/ui/select";
// // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // import { Separator } from "@/components/ui/separator";
// // import { ScrollArea } from "@/components/ui/scroll-area";
// // import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
// // import branchService, {
// //   Branch, BranchWithDetails, EmployeeDTO,
// // } from "@/services/branchService";
// // import employeeService, { Employee } from "@/services/employeeService";
// // import { useAuth } from "@/contexts/AuthContext";
// // import { useToast } from "@/hooks/use-toast";

// // // ─── All RITCO Branches ───────────────────────────────────────────────────────
// // const RITCO_BRANCHES_DATA = [
// //   { name: "Nyabugogo Bus Park", code: "KGL-001", province: "Kigali City" },
// //   { name: "Nyamirambo",         code: "KGL-002", province: "Kigali City" },
// //   { name: "Nyanza–Kicukiro",    code: "KGL-003", province: "Kigali City" },
// //   { name: "Musanze",            code: "NOR-001", province: "Northern Province" },
// //   { name: "Gicumbi",            code: "NOR-002", province: "Northern Province" },
// //   { name: "Base",               code: "NOR-003", province: "Northern Province" },
// //   { name: "Mukamira",           code: "NOR-004", province: "Northern Province" },
// //   { name: "Rubavu",             code: "WST-001", province: "Western Province" },
// //   { name: "Karongi",            code: "WST-002", province: "Western Province" },
// //   { name: "Ngororero",          code: "WST-003", province: "Western Province" },
// //   { name: "Rusizi",             code: "WST-004", province: "Western Province" },
// //   { name: "Nyamasheke",         code: "WST-005", province: "Western Province" },
// //   { name: "Muhanga",            code: "STH-001", province: "Southern Province" },
// //   { name: "Ruhango",            code: "STH-002", province: "Southern Province" },
// //   { name: "Nyanza",             code: "STH-003", province: "Southern Province" },
// //   { name: "Huye",               code: "STH-004", province: "Southern Province" },
// //   { name: "Nyamagabe",          code: "STH-005", province: "Southern Province" },
// //   { name: "Kamembe",            code: "STH-006", province: "Southern Province" },
// //   { name: "Rwamagana",          code: "EST-001", province: "Eastern Province" },
// //   { name: "Kayonza",            code: "EST-002", province: "Eastern Province" },
// //   { name: "Kagitumba",          code: "EST-003", province: "Eastern Province" },
// //   { name: "Nyagatare",          code: "EST-004", province: "Eastern Province" },
// //   { name: "Rusumo",             code: "EST-005", province: "Eastern Province" },
// // ];

// // const PROVINCE_ICONS: Record<string, string> = {
// //   "Kigali City":       "🏙️",
// //   "Northern Province": "🌄",
// //   "Western Province":  "🌊",
// //   "Southern Province": "🌾",
// //   "Eastern Province":  "🌅",
// // };

// // const PROVINCE_ORDER = [
// //   "Kigali City",
// //   "Northern Province",
// //   "Western Province",
// //   "Southern Province",
// //   "Eastern Province",
// // ];

// // const BRANCHES_BY_PROVINCE: Record<string, typeof RITCO_BRANCHES_DATA> = {};
// // RITCO_BRANCHES_DATA.forEach(branch => {
// //   if (!BRANCHES_BY_PROVINCE[branch.province]) BRANCHES_BY_PROVINCE[branch.province] = [];
// //   BRANCHES_BY_PROVINCE[branch.province].push(branch);
// // });

// // const getProvince    = (n: string) => RITCO_BRANCHES_DATA.find(b => b.name === n)?.province || "Other";
// // const getBranchCode  = (n: string) => RITCO_BRANCHES_DATA.find(b => b.name === n)?.code || "";

// // // ─── Enhanced Components ──────────────────────────────────────────────────────

// // const BranchCodeBadge = ({ code }: { code: string }) => (
// //   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gradient-to-r from-blue-100 to-blue-50 dark:from-blue-900/40 dark:to-blue-800/30 text-blue-700 dark:text-blue-300 text-xs font-mono font-semibold tracking-wide shadow-sm">
// //     <Hash className="w-2.5 h-2.5" />{code}
// //   </span>
// // );

// // const StatusBadge = ({ status = "Active" }: { status?: string }) => (
// //   <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium shadow-sm ${
// //     status === "Active"
// //       ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
// //       : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
// //   }`}>
// //     {status === "Active" ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
// //     {status}
// //   </span>
// // );

// // const EmployeeAvatar = ({
// //   profilePicture, firstName, lastName, className = "w-8 h-8", showFallbackIcon = false,
// // }: { profilePicture?: string | null; firstName?: string; lastName?: string; className?: string; showFallbackIcon?: boolean }) => {
// //   const src = profilePicture
// //     ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
// //     : null;
// //   return (
// //     <Avatar className={`${className} ring-2 ring-white dark:ring-slate-800 shadow-md`}>
// //       {src && <AvatarImage src={src} className="object-cover" />}
// //       <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-xs font-bold">
// //         {showFallbackIcon ? <UserIcon className="w-4 h-4" /> : `${firstName?.charAt(0) || ""}${lastName?.charAt(0) || ""}`}
// //       </AvatarFallback>
// //     </Avatar>
// //   );
// // };

// // // Enhanced Employee Card Component for Details Dialog
// // const EmployeeDetailsCard: React.FC<{ employee: EmployeeDTO | Employee }> = ({ employee }) => {
// //   const fullName = `${employee.firstName || ""} ${employee.lastName || ""}`.trim();
// //   const initials = `${employee.firstName?.charAt(0) || ""}${employee.lastName?.charAt(0) || ""}`.toUpperCase();
  
// //   return (
// //     <div className="group relative bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
// //       {/* Gradient accent bar */}
// //       <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-teal-500" />
      
// //       <div className="p-4">
// //         <div className="flex items-start gap-4">
// //           {/* Avatar */}
// //           <EmployeeAvatar 
// //             profilePicture={employee.profilePicture} 
// //             firstName={employee.firstName} 
// //             lastName={employee.lastName} 
// //             className="w-14 h-14 ring-3 ring-white dark:ring-slate-800 shadow-lg"
// //           />
          
// //           {/* Main Info */}
// //           <div className="flex-1 min-w-0">
// //             <div className="flex items-center gap-2 flex-wrap">
// //               <h4 className="font-bold text-gray-900 dark:text-white text-base">{fullName}</h4>
// //               {employee.status === "Active" && (
// //                 <BadgeCheck className="w-4 h-4 text-emerald-500" />
// //               )}
// //             </div>
            
// //             <div className="flex items-center gap-2 mt-1 flex-wrap">
// //               {employee.jobTitle && (
// //                 <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">
// //                   <Briefcase className="w-2.5 h-2.5" />
// //                   {employee.jobTitle}
// //                 </span>
// //               )}
// //               {employee.department && (
// //                 <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">
// //                   <Users className="w-2.5 h-2.5" />
// //                   {employee.department}
// //                 </span>
// //               )}
// //               {employee.employmentType && (
// //                 <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">
// //                   <Clock className="w-2.5 h-2.5" />
// //                   {employee.employmentType}
// //                 </span>
// //               )}
// //             </div>
// //           </div>
          
// //           {/* Status */}
// //           <StatusBadge status={employee.status} />
// //         </div>
        
// //         <Separator className="my-3" />
        
// //         {/* Detailed Info Grid */}
// //         <div className="grid grid-cols-2 gap-3 text-sm">
// //           {employee.email && (
// //             <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
// //               <MailIcon className="w-3.5 h-3.5 text-gray-400" />
// //               <span className="truncate text-xs">{employee.email}</span>
// //             </div>
// //           )}
// //           {employee.phoneNumber1 && (
// //             <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
// //               <PhoneIcon className="w-3.5 h-3.5 text-gray-400" />
// //               <span className="text-xs">{employee.phoneNumber1}</span>
// //             </div>
// //           )}
// //           {employee.dateOfBirth && (
// //             <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
// //               <CalendarDays className="w-3.5 h-3.5 text-gray-400" />
// //               <span className="text-xs">Born: {new Date(employee.dateOfBirth).toLocaleDateString()}</span>
// //             </div>
// //           )}
// //           {employee.startDate && (
// //             <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
// //               <Calendar className="w-3.5 h-3.5 text-gray-400" />
// //               <span className="text-xs">Since: {new Date(employee.startDate).toLocaleDateString()}</span>
// //             </div>
// //           )}
// //           {employee.basicSalary !== undefined && employee.basicSalary > 0 && (
// //             <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 col-span-2">
// //               <DollarSign className="w-3.5 h-3.5 text-gray-400" />
// //               <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
// //                 RWF {employee.basicSalary.toLocaleString()}
// //               </span>
// //             </div>
// //           )}
// //         </div>
        
// //         {/* Next of Kin Section (if available) */}
// //         {(employee.nextOfKinName || employee.nextOfKinRelationship || employee.nextOfKinPhone) && (
// //           <>
// //             <Separator className="my-3" />
// //             <div className="space-y-2">
// //               <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-1">
// //                 <Shield className="w-3 h-3" /> Emergency Contact
// //               </p>
// //               <div className="grid grid-cols-1 gap-1 text-xs text-gray-600 dark:text-gray-300">
// //                 {employee.nextOfKinName && <span>👤 {employee.nextOfKinName}</span>}
// //                 {employee.nextOfKinRelationship && <span>📌 {employee.nextOfKinRelationship}</span>}
// //                 {employee.nextOfKinPhone && <span>📞 {employee.nextOfKinPhone}</span>}
// //               </div>
// //             </div>
// //           </>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // // ─── Manager Picker ───────────────────────────────────────────────────────────
// // const ManagerPicker: React.FC<{
// //   employees: Employee[]; selectedId: string; selectedName: string;
// //   onSelect: (id: string, name: string) => void;
// // }> = ({ employees, selectedId, selectedName, onSelect }) => {
// //   const [open, setOpen] = useState(false);
// //   const [query, setQuery] = useState("");
// //   const filtered = employees.filter(emp =>
// //     `${emp.firstName} ${emp.lastName} ${emp.jobTitle ?? ""} ${emp.department ?? ""}`.toLowerCase().includes(query.toLowerCase())
// //   );
// //   const selected = selectedId ? employees.find(e => String(e.employeeId) === selectedId) : null;
// //   return (
// //     <Dialog open={open} onOpenChange={setOpen}>
// //       <DialogTrigger asChild>
// //         <button type="button" className="w-full flex items-center gap-3 px-3 py-2 rounded-xl border border-input bg-background text-sm hover:bg-muted/50 transition-all duration-200 text-left shadow-sm">
// //           {selected ? (
// //             <>
// //               <EmployeeAvatar profilePicture={selected.profilePicture} firstName={selected.firstName} lastName={selected.lastName} className="w-7 h-7 shrink-0" />
// //               <div className="flex-1 min-w-0">
// //                 <p className="font-medium truncate">{selected.firstName} {selected.lastName}</p>
// //                 {selected.jobTitle && <p className="text-xs text-muted-foreground truncate">{selected.jobTitle}</p>}
// //               </div>
// //               <span role="button" onClick={e => { e.stopPropagation(); onSelect("", ""); }} className="ml-auto text-muted-foreground hover:text-foreground"><X className="w-3.5 h-3.5" /></span>
// //             </>
// //           ) : (
// //             <><UserCheck className="w-4 h-4 text-muted-foreground shrink-0" /><span className="text-muted-foreground">{selectedName || "Select from existing employees…"}</span></>
// //           )}
// //         </button>
// //       </DialogTrigger>
// //       <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden rounded-2xl">
// //         <DialogHeader className="px-4 pt-4 pb-3 border-b bg-gradient-to-r from-blue-50 to-white dark:from-blue-950/20 dark:to-slate-900">
// //           <DialogTitle className="text-sm font-semibold flex items-center gap-2">
// //             <UserCheck className="w-4 h-4 text-blue-600" /> Select Branch Manager
// //           </DialogTitle>
// //         </DialogHeader>
// //         <div className="px-3 py-2 border-b">
// //           <div className="relative">
// //             <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
// //             <Input autoFocus placeholder="Search employees…" value={query} onChange={e => setQuery(e.target.value)} className="pl-8 h-8 text-sm rounded-lg" />
// //           </div>
// //         </div>
// //         <ScrollArea className="max-h-72">
// //           <div className="py-1">
// //             {filtered.length === 0 ? (
// //               <p className="text-sm text-muted-foreground text-center py-6">No employees found.</p>
// //             ) : filtered.map(emp => (
// //               <button key={emp.employeeId} type="button" onClick={() => { onSelect(String(emp.employeeId), `${emp.firstName} ${emp.lastName}`); setOpen(false); setQuery(""); }}
// //                 className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted/60 transition-colors ${String(emp.employeeId) === selectedId ? "bg-blue-50 dark:bg-blue-950/30" : ""}`}>
// //                 <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} className="w-8 h-8 shrink-0" />
// //                 <div className="flex-1 min-w-0">
// //                   <p className="text-sm font-medium truncate">{emp.firstName} {emp.lastName}</p>
// //                   <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
// //                 </div>
// //                 {String(emp.employeeId) === selectedId && <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />}
// //               </button>
// //             ))}
// //           </div>
// //         </ScrollArea>
// //         <div className="px-4 py-2.5 border-t bg-muted/30">
// //           <p className="text-xs text-muted-foreground flex items-center gap-1.5"><MailIcon className="w-3 h-3" />A notification email will be sent to the selected manager.</p>
// //         </div>
// //       </DialogContent>
// //     </Dialog>
// //   );
// // };

// // const emptyForm = {
// //   branchName: "", location: "", manager: "", managerId: "",
// //   phone: "", email: "", status: "Active", reportsOrNotes: "",
// // };

// // // ─── Main Component ───────────────────────────────────────────────────────────
// // const Branches = () => {
// //   const { user } = useAuth();
// //   const { toast } = useToast();
// //   const [branches, setBranches]         = useState<Branch[]>([]);
// //   const [employees, setEmployees]       = useState<Employee[]>([]);
// //   const [loading, setLoading]           = useState(true);
// //   const [searchTerm, setSearchTerm]     = useState("");
// //   const [showCreateDialog, setShowCreateDialog] = useState(false);
// //   const [showEditDialog, setShowEditDialog]     = useState(false);
// //   const [showDetailsDialog, setShowDetailsDialog] = useState(false);
// //   const [showEmpDialog, setShowEmpDialog]       = useState(false);
// //   const [selectedBranch, setSelectedBranch]     = useState<BranchWithDetails | null>(null);
// //   const [availableEmployees, setAvailableEmployees] = useState<EmployeeDTO[]>([]);
// //   const [processing, setProcessing]     = useState(false);
// //   const [formData, setFormData]         = useState({ ...emptyForm });
// //   const canAdmin = user?.role === "admin";

// //   // ─── Fetch ──────────────────────────────────────────────────────────────────
// //   const fetchBranchesData = useCallback(async () => {
// //     try {
// //       setLoading(true);
// //       let branchData: Branch[] = [];
// //       let empData: Employee[] = [];
// //       try {
// //         branchData = await branchService.getAllBranches();
// //       } catch {
// //         branchData = [
// //           { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
// //           { branchId: 30004, branchName: "Nyamirambo",         branchCode: "KGL-002", location: "Kigali City", status: "Active" },
// //           { branchId: 1,     branchName: "Musanze",            branchCode: "NOR-001", location: "Northern Province", status: "Active" },
// //           { branchId: 2,     branchName: "Rubavu",             branchCode: "WST-001", location: "Western Province",  status: "Active" },
// //         ];
// //       }
// //       try { empData = await employeeService.getAllEmployees(); } catch { empData = []; }

// //       const countByBranch = empData.reduce((acc, emp) => {
// //         if (emp.branchId) acc[emp.branchId] = (acc[emp.branchId] || 0) + 1;
// //         return acc;
// //       }, {} as Record<number, number>);

// //       setBranches(branchData.map(b => ({ ...b, totalEmployees: countByBranch[b.branchId || 0] || 0 })));
// //       setEmployees(empData);
// //     } catch (err: any) {
// //       toast({ title: "Error", description: err.message || "Failed to load data", variant: "destructive" });
// //     } finally { setLoading(false); }
// //   }, [toast]);

// //   useEffect(() => { fetchBranchesData(); }, [fetchBranchesData]);

// //   // ─── Helpers ─────────────────────────────────────────────────────────────────
// //   const handleManagerSelect = (managerId: string, managerName: string) => {
// //     setFormData(f => ({ ...f, managerId, manager: managerName }));
// //   };

// //   // ─── CRUD ────────────────────────────────────────────────────────────────────
// //   const handleCreate = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (!formData.branchName) { toast({ title: "Required", description: "Select a branch name", variant: "destructive" }); return; }
// //     if (employees.length === 0) { toast({ title: "Cannot Create Branch", description: "Add employees first.", variant: "destructive" }); return; }
// //     try {
// //       setProcessing(true);
// //       const newBranch = await branchService.createBranch({
// //         branchName: formData.branchName, branchCode: getBranchCode(formData.branchName),
// //         location: formData.location, manager: formData.manager,
// //         phone: formData.phone, email: formData.email,
// //         status: formData.status, reportsOrNotes: formData.reportsOrNotes,
// //       });
// //       toast({ title: "Branch Created", description: `${formData.branchName} added successfully.` });
// //       setFormData({ ...emptyForm });
// //       setShowCreateDialog(false);
// //       await fetchBranchesData();
// //       if (newBranch.branchId) {
// //         const details = await branchService.getBranchDetails(newBranch.branchId);
// //         setSelectedBranch(details);
// //         const empList = await branchService.getAvailableEmployees();
// //         setAvailableEmployees(empList);
// //         setShowEmpDialog(true);
// //       }
// //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// //     finally { setProcessing(false); }
// //   };

// //   const openEdit = (branch: Branch) => {
// //     setFormData({ branchName: branch.branchName || "", location: branch.location || "", manager: branch.manager || "", managerId: "", phone: branch.phone || "", email: branch.email || "", status: branch.status || "Active", reportsOrNotes: (branch as any).reportsOrNotes || "" });
// //     setSelectedBranch(branch as BranchWithDetails);
// //     setShowEditDialog(true);
// //   };

// //   const handleEdit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (!selectedBranch?.branchId) return;
// //     try {
// //       setProcessing(true);
// //       await branchService.updateBranch(selectedBranch.branchId, {
// //         branchName: formData.branchName, branchCode: getBranchCode(formData.branchName) || selectedBranch.branchCode,
// //         location: formData.location, manager: formData.manager,
// //         phone: formData.phone, email: formData.email,
// //         status: formData.status, reportsOrNotes: formData.reportsOrNotes,
// //       });
// //       toast({ title: "Branch updated" });
// //       setShowEditDialog(false);
// //       await fetchBranchesData();
// //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// //     finally { setProcessing(false); }
// //   };

// //   const handleDelete = async (branchId: number | undefined, name: string) => {
// //     if (!branchId) return;
// //     const branch = branches.find(b => b.branchId === branchId);
// //     if (branch && (branch.totalEmployees || 0) > 0) {
// //       toast({ title: "Cannot Delete", description: `Reassign the ${branch.totalEmployees} employee(s) first.`, variant: "destructive" }); return;
// //     }
// //     if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
// //     try {
// //       setProcessing(true);
// //       await branchService.deleteBranch(branchId);
// //       toast({ title: "Deleted", description: `${name} removed.` });
// //       await fetchBranchesData();
// //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// //     finally { setProcessing(false); }
// //   };

// //   // ─── Open Details with Enhanced Employee List ───────────────────────────────
// //   const handleViewDetails = async (branch: Branch) => {
// //     if (!branch.branchId) return;
// //     try {
// //       const details = await branchService.getBranchDetails(branch.branchId);
// //       // Also fetch full employee details for better display
// //       const allEmployees = await employeeService.getAllEmployees();
// //       const branchEmployees = allEmployees.filter(emp => emp.branchId === branch.branchId);
// //       setSelectedBranch({ ...details, employees: branchEmployees });
// //       setShowDetailsDialog(true);
// //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// //   };

// //   // ─── Open Manage Employees (assign/unassign) ──────────────────────────────────
// //   const openManageEmployees = async (branch: Branch) => {
// //     if (!branch.branchId) return;
// //     try {
// //       const [empList, details] = await Promise.all([
// //         branchService.getAvailableEmployees(),
// //         branchService.getBranchDetails(branch.branchId),
// //       ]);
// //       setAvailableEmployees(empList);
// //       setSelectedBranch(details);
// //       setShowEmpDialog(true);
// //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// //   };

// //   const handleAssignEmployee = async (employeeId: number | undefined) => {
// //     if (!selectedBranch?.branchId || !employeeId) return;
// //     try {
// //       setProcessing(true);
// //       await branchService.assignEmployeeToBranch(selectedBranch.branchId, employeeId);
// //       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
// //       setSelectedBranch(updated);
// //       setAvailableEmployees(prev => prev.filter(e => e.employeeId !== employeeId));
// //       await fetchBranchesData();
// //       toast({ title: "Employee assigned" });
// //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// //     finally { setProcessing(false); }
// //   };

// //   const handleUnassignEmployee = async (employeeId: number | undefined) => {
// //     if (!selectedBranch?.branchId || !employeeId) return;
// //     try {
// //       setProcessing(true);
// //       await branchService.unassignEmployeeFromBranch(selectedBranch.branchId, employeeId);
// //       const [updated, empList] = await Promise.all([
// //         branchService.getBranchDetails(selectedBranch.branchId),
// //         branchService.getAvailableEmployees(),
// //       ]);
// //       setSelectedBranch(updated);
// //       setAvailableEmployees(empList);
// //       await fetchBranchesData();
// //       toast({ title: "Employee removed from branch" });
// //     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
// //     finally { setProcessing(false); }
// //   };

// //   // ─── Derived ─────────────────────────────────────────────────────────────────
// //   const emptyBranches = branches.filter(b => (b.totalEmployees || 0) === 0);
// //   const filtered = branches.filter(b =>
// //     b.branchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //     b.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //     b.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //     (b.branchCode || "").toLowerCase().includes(searchTerm.toLowerCase())
// //   );

// //   // ─── Form sub-components ──────────────────────────────────────────────────────
// //   const BranchNameSelect = ({ isEdit = false }: { isEdit?: boolean }) =>
// //     isEdit ? (
// //       <Input value={formData.branchName} onChange={e => setFormData(f => ({ ...f, branchName: e.target.value }))} className="rounded-xl" />
// //     ) : (
// //       <Select value={formData.branchName} onValueChange={n => setFormData(f => ({ ...f, branchName: n, location: getProvince(n) }))}>
// //         <SelectTrigger className="rounded-xl"><SelectValue placeholder="Choose a branch…" /></SelectTrigger>
// //         <SelectContent className="max-h-72">
// //           {PROVINCE_ORDER.map(province => {
// //             const list = BRANCHES_BY_PROVINCE[province];
// //             if (!list?.length) return null;
// //             return (
// //               <React.Fragment key={province}>
// //                 <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/60 flex items-center gap-1.5 sticky top-0 z-10">
// //                   <span>{PROVINCE_ICONS[province]}</span><span>{province}</span>
// //                 </div>
// //                 {list.map(branch => (
// //                   <SelectItem key={branch.name} value={branch.name} className="pl-6">
// //                     <span className="flex items-center gap-2">{branch.name}<BranchCodeBadge code={branch.code} /></span>
// //                   </SelectItem>
// //                 ))}
// //               </React.Fragment>
// //             );
// //           })}
// //         </SelectContent>
// //       </Select>
// //     );

// //   const BranchFormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
// //     <div className="space-y-4">
// //       <div className="space-y-1.5"><Label>{isEdit ? "Branch Name" : "Select RITCO Branch *"}</Label><BranchNameSelect isEdit={isEdit} /></div>
// //       {formData.branchName && (
// //         <div className="space-y-1.5">
// //           <Label>Branch Code</Label>
// //           <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-input bg-muted/40">
// //             <Hash className="w-4 h-4 text-blue-500 shrink-0" />
// //             <BranchCodeBadge code={getBranchCode(formData.branchName)} />
// //             <span className="text-xs text-muted-foreground ml-1">(auto-assigned)</span>
// //           </div>
// //         </div>
// //       )}
// //       <div className="space-y-1.5">
// //         <Label>Province / Location</Label>
// //         <Input value={formData.location} readOnly={!isEdit} onChange={e => setFormData(f => ({ ...f, location: e.target.value }))} className={`rounded-xl ${!isEdit ? "bg-muted text-muted-foreground" : ""}`} placeholder="Province" />
// //       </div>
// //       <div className="space-y-1.5">
// //         <Label className="flex items-center gap-1.5"><UserCheck className="w-4 h-4 text-primary" />Branch Manager</Label>
// //         <ManagerPicker employees={employees} selectedId={formData.managerId} selectedName={formData.manager} onSelect={handleManagerSelect} />
// //         <p className="text-xs text-muted-foreground">A notification email will be sent on save.</p>
// //       </div>
// //       <div className="grid grid-cols-2 gap-4">
// //         <div className="space-y-1.5"><Label>Phone</Label><Input placeholder="+250…" value={formData.phone} onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))} className="rounded-xl" /></div>
// //         <div className="space-y-1.5"><Label>Email</Label><Input type="email" placeholder="branch@ritco.rw" value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} className="rounded-xl" /></div>
// //       </div>
// //       <div className="space-y-1.5">
// //         <Label>Status</Label>
// //         <Select value={formData.status} onValueChange={val => setFormData(f => ({ ...f, status: val }))}>
// //           <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
// //           <SelectContent><SelectItem value="Active">Active</SelectItem><SelectItem value="Inactive">Inactive</SelectItem></SelectContent>
// //         </Select>
// //       </div>
// //       <div className="space-y-1.5"><Label>Notes / Reports</Label><Textarea placeholder="Any additional notes…" rows={2} value={formData.reportsOrNotes} onChange={e => setFormData(f => ({ ...f, reportsOrNotes: e.target.value }))} className="rounded-xl" /></div>
// //       {!isEdit && employees.length === 0 && (
// //         <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200">
// //           <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
// //           <p className="text-xs text-amber-700">No employees exist. Please add employees first.</p>
// //         </div>
// //       )}
// //     </div>
// //   );

// //   if (loading) return (
// //     <div className="flex items-center justify-center h-96">
// //       <div className="text-center space-y-3">
// //         <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
// //         <p className="text-muted-foreground text-sm">Loading branches…</p>
// //       </div>
// //     </div>
// //   );

// //   return (
// //     <TooltipProvider>
// //       <div className="space-y-6 p-1 animate-fade-in">

// //         {/* Header with Gradient */}
// //         <div className="flex items-center justify-between flex-wrap gap-3">
// //           <div>
// //             <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
// //               <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-md">
// //                 <Building2 className="w-4 h-4 text-white" />
// //               </div>
// //               Branches
// //             </h1>
// //             <p className="text-muted-foreground mt-1 text-sm">Manage RITCO branches across Rwanda</p>
// //           </div>
// //           <div className="flex gap-2">
// //             {canAdmin && (
// //               <Button variant="outline" size="sm" onClick={fetchBranchesData} disabled={loading} className="rounded-xl">
// //                 <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />Refresh
// //               </Button>
// //             )}
// //             {canAdmin && (
// //               <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
// //                 <DialogTrigger asChild>
// //                   <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-600/20 rounded-xl" disabled={employees.length === 0}>
// //                     <Plus className="w-4 h-4 mr-2" />Add Branch
// //                   </Button>
// //                 </DialogTrigger>
// //                 <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto rounded-2xl">
// //                   <DialogHeader>
// //                     <DialogTitle>Create New Branch</DialogTitle>
// //                     <DialogDescription>Branches can only be created when employees exist.</DialogDescription>
// //                   </DialogHeader>
// //                   <form onSubmit={handleCreate} className="space-y-4 pt-2">
// //                     <BranchFormFields />
// //                     <Button type="submit" disabled={processing || !formData.branchName || employees.length === 0} className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl">
// //                       {processing ? "Creating…" : "Create Branch"}
// //                     </Button>
// //                   </form>
// //                 </DialogContent>
// //               </Dialog>
// //             )}
// //           </div>
// //         </div>

// //         {/* Warning banner */}
// //         {emptyBranches.length > 0 && (
// //           <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 shadow-sm">
// //             <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
// //             <div className="flex-1">
// //               <p className="text-sm font-semibold text-amber-800">Branches Without Employees</p>
// //               <p className="text-xs text-amber-700">{emptyBranches.map(b => b.branchName).join(", ")} — hidden from main view until employees are assigned.</p>
// //             </div>
// //           </div>
// //         )}

// //         {/* Search */}
// //         <div className="flex gap-2">
// //           <div className="relative flex-1">
// //             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //             <Input placeholder="Search by name, location, manager, or code…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-9 rounded-xl" />
// //           </div>
// //           {searchTerm && <Button variant="outline" onClick={() => setSearchTerm("")} className="px-3 rounded-xl"><X className="w-4 h-4" /></Button>}
// //         </div>

// //         {/* Branch Cards — only branches with employees */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
// //           {filtered.filter(b => (b.totalEmployees || 0) > 0).length > 0 ? (
// //             filtered.filter(b => (b.totalEmployees || 0) > 0).map(branch => (
// //               <Card key={branch.branchId} className="border-border/40 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group bg-white dark:bg-slate-900 rounded-2xl">
// //                 {/* Gradient top bar */}
// //                 <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-teal-500 to-blue-500" />
                
// //                 <CardHeader className="pb-3">
// //                   <div className="flex items-start justify-between">
// //                     <div className="space-y-1 flex-1">
// //                       <div className="flex items-center gap-2 flex-wrap">
// //                         <CardTitle className="text-lg font-black group-hover:text-blue-600 transition-colors">{branch.branchName}</CardTitle>
// //                         <BranchCodeBadge code={branch.branchCode || getBranchCode(branch.branchName || "")} />
// //                       </div>
// //                       <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
// //                         <MapPin className="w-3.5 h-3.5 shrink-0" />{branch.location || "Location not set"}
// //                       </div>
// //                       {branch.manager && (
// //                         <div className="flex items-center gap-2 mt-1 p-1.5 bg-muted/30 rounded-lg -ml-1.5">
// //                           {(() => {
// //                             const mgr = employees.find(e => `${e.firstName} ${e.lastName}` === branch.manager);
// //                             return mgr ? <EmployeeAvatar profilePicture={mgr.profilePicture} firstName={mgr.firstName} lastName={mgr.lastName} className="w-5 h-5" /> : null;
// //                           })()}
// //                           <p className="text-xs text-muted-foreground">Manager: <span className="font-semibold text-foreground">{branch.manager}</span></p>
// //                         </div>
// //                       )}
// //                     </div>
// //                     <StatusBadge status={branch.status} />
// //                   </div>
// //                 </CardHeader>

// //                 <CardContent>
// //                   {/* Employee count stat with progress bar */}
// //                   <div className="p-3 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-100 dark:border-blue-800 mb-4">
// //                     <div className="flex items-center justify-between mb-1">
// //                       <div className="flex items-center gap-2">
// //                         <Users className="w-4 h-4 text-blue-600" />
// //                         <span className="text-xs font-medium text-muted-foreground">Employees</span>
// //                       </div>
// //                       <span className="text-2xl font-black text-blue-600">{branch.totalEmployees || 0}</span>
// //                     </div>
// //                     <div className="w-full h-1.5 bg-blue-100 dark:bg-blue-900 rounded-full overflow-hidden">
// //                       <div 
// //                         className="h-full bg-gradient-to-r from-blue-500 to-teal-500 rounded-full transition-all duration-500"
// //                         style={{ width: `${Math.min(100, ((branch.totalEmployees || 0) / 20) * 100)}%` }}
// //                       />
// //                     </div>
// //                   </div>

// //                   {branch.phone && (
// //                     <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
// //                       <Phone className="w-3 h-3" />{branch.phone}
// //                     </div>
// //                   )}
// //                   {branch.email && (
// //                     <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
// //                       <Mail className="w-3 h-3" />{branch.email}
// //                     </div>
// //                   )}

// //                   {/* Action buttons */}
// //                   <div className="flex gap-2 mt-2">
// //                     <Tooltip>
// //                       <TooltipTrigger asChild>
// //                         <Button variant="outline" size="sm" className="flex-1 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all" onClick={() => handleViewDetails(branch)}>
// //                           <Eye className="w-4 h-4 mr-1" />Details
// //                         </Button>
// //                       </TooltipTrigger>
// //                       <TooltipContent>View branch details and employees</TooltipContent>
// //                     </Tooltip>
                    
// //                     {canAdmin && (
// //                       <>
// //                         <Tooltip>
// //                           <TooltipTrigger asChild>
// //                             <Button variant="outline" size="sm" className="rounded-xl hover:bg-teal-50 hover:border-teal-200" onClick={() => openManageEmployees(branch)}>
// //                               <Users className="w-4 h-4" />
// //                             </Button>
// //                           </TooltipTrigger>
// //                           <TooltipContent>Manage employees</TooltipContent>
// //                         </Tooltip>
                        
// //                         <Tooltip>
// //                           <TooltipTrigger asChild>
// //                             <Button variant="outline" size="sm" className="rounded-xl hover:bg-amber-50 hover:border-amber-200" onClick={() => openEdit(branch)}>
// //                               <Edit className="w-4 h-4" />
// //                             </Button>
// //                           </TooltipTrigger>
// //                           <TooltipContent>Edit branch</TooltipContent>
// //                         </Tooltip>
                        
// //                         <Tooltip>
// //                           <TooltipTrigger asChild>
// //                             <Button variant="outline" size="sm" className="rounded-xl hover:bg-red-50 hover:border-red-200 hover:text-red-600"
// //                               disabled={processing || (branch.totalEmployees || 0) > 0}
// //                               onClick={() => handleDelete(branch.branchId, branch.branchName || "")}>
// //                               <Trash2 className="w-4 h-4" />
// //                             </Button>
// //                           </TooltipTrigger>
// //                           <TooltipContent>
// //                             {branch.totalEmployees && branch.totalEmployees > 0 ? "Cannot delete - has employees" : "Delete branch"}
// //                           </TooltipContent>
// //                         </Tooltip>
// //                       </>
// //                     )}
// //                   </div>
// //                 </CardContent>
// //               </Card>
// //             ))
// //           ) : (
// //             <div className="col-span-full text-center py-16">
// //               <Building2 className="w-10 h-10 mx-auto mb-3 opacity-40" />
// //               <p className="text-muted-foreground font-medium">
// //                 {searchTerm ? "No branches match your search" : "No branches with employees found"}
// //               </p>
// //               {!searchTerm && canAdmin && employees.length > 0 && (
// //                 <Button onClick={() => setShowCreateDialog(true)} className="mt-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl">
// //                   <Plus className="w-4 h-4 mr-2" />Create First Branch
// //                 </Button>
// //               )}
// //               {!searchTerm && employees.length === 0 && (
// //                 <p className="text-sm text-muted-foreground mt-2">Add employees first before creating branches.</p>
// //               )}
// //             </div>
// //           )}
// //         </div>

// //         {/* ── Enhanced Details Dialog with Employee Cards ─────────────────────── */}
// //         <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
// //           <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col rounded-2xl p-0">
// //             <DialogHeader className="px-6 pt-6 pb-3 border-b">
// //               <DialogTitle className="flex items-center gap-2 text-xl">
// //                 <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600">
// //                   <Building2 className="w-4 h-4 text-white" />
// //                 </div>
// //                 {selectedBranch?.branchName}
// //                 {selectedBranch?.branchCode && <BranchCodeBadge code={selectedBranch.branchCode} />}
// //               </DialogTitle>
// //               <DialogDescription className="flex items-center gap-1.5 mt-1">
// //                 <MapPinIcon className="w-3.5 h-3.5" />{selectedBranch?.location || "Location not set"}
// //               </DialogDescription>
// //             </DialogHeader>

// //             <ScrollArea className="flex-1 px-6 py-4">
// //               {selectedBranch && (
// //                 <div className="space-y-6">
// //                   {/* Branch Info Grid */}
// //                   <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
// //                     <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 border border-emerald-100 dark:border-emerald-800">
// //                       <p className="text-xs text-muted-foreground mb-1">Status</p>
// //                       <StatusBadge status={selectedBranch.status} />
// //                     </div>
// //                     <div className="p-3 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border border-blue-100 dark:border-blue-800">
// //                       <p className="text-xs text-muted-foreground mb-1">Total Employees</p>
// //                       <p className="text-2xl font-black text-blue-600">{selectedBranch.totalEmployees || 0}</p>
// //                     </div>
// //                     {selectedBranch.phone && (
// //                       <div className="p-3 rounded-xl bg-muted/40 border border-border/30 col-span-2 md:col-span-1">
// //                         <p className="text-xs text-muted-foreground mb-1">Phone</p>
// //                         <p className="font-medium flex items-center gap-1.5 text-sm"><Phone className="w-3.5 h-3.5" />{selectedBranch.phone}</p>
// //                       </div>
// //                     )}
// //                     {selectedBranch.email && (
// //                       <div className="p-3 rounded-xl bg-muted/40 border border-border/30 col-span-2 md:col-span-1">
// //                         <p className="text-xs text-muted-foreground mb-1">Email</p>
// //                         <p className="font-medium flex items-center gap-1.5 text-sm truncate"><Mail className="w-3.5 h-3.5 shrink-0" />{selectedBranch.email}</p>
// //                       </div>
// //                     )}
// //                   </div>

// //                   {/* Manager Section */}
// //                   {selectedBranch.manager && (
// //                     <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 border border-amber-100 dark:border-amber-800">
// //                       <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1">
// //                         <Star className="w-3 h-3 text-amber-500" /> Branch Manager
// //                       </p>
// //                       <div className="flex items-center gap-3">
// //                         {(() => {
// //                           const mgr = employees.find(e => `${e.firstName} ${e.lastName}` === selectedBranch.manager);
// //                           return mgr ? <EmployeeAvatar profilePicture={mgr.profilePicture} firstName={mgr.firstName} lastName={mgr.lastName} className="w-10 h-10" /> : <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center text-white font-bold">{selectedBranch.manager.charAt(0)}</div>;
// //                         })()}
// //                         <div>
// //                           <p className="font-bold text-foreground">{selectedBranch.manager}</p>
// //                           <p className="text-xs text-muted-foreground">Responsible for branch operations</p>
// //                         </div>
// //                       </div>
// //                     </div>
// //                   )}

// //                   {/* Employees Section - Enhanced Cards */}
// //                   <div>
// //                     <div className="flex items-center justify-between mb-4">
// //                       <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
// //                         <Users className="w-4 h-4 text-blue-600" />
// //                         Employees in this Branch
// //                         <Badge variant="secondary" className="rounded-full px-2.5 py-0.5">
// //                           {(selectedBranch as any).employees?.length || employees.filter(e => e.branchId === selectedBranch.branchId).length}
// //                         </Badge>
// //                       </h3>
// //                     </div>
                    
// //                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                       {((): Employee[] => {
// //                         const branchEmps: Employee[] = (selectedBranch as any).employees?.length
// //                           ? (selectedBranch as any).employees
// //                           : employees.filter(e => e.branchId === selectedBranch.branchId);
// //                         return branchEmps;
// //                       })().length > 0 ? (
// //                         ((): Employee[] => {
// //                           return (selectedBranch as any).employees?.length
// //                             ? (selectedBranch as any).employees
// //                             : employees.filter(e => e.branchId === selectedBranch.branchId);
// //                         })().map(emp => (
// //                           <EmployeeDetailsCard key={emp.employeeId} employee={emp} />
// //                         ))
// //                       ) : (
// //                         <div className="col-span-2 text-center py-12 text-muted-foreground bg-muted/20 rounded-xl">
// //                           <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
// //                           <p className="text-sm">No employees assigned to this branch yet</p>
// //                           {canAdmin && (
// //                             <Button 
// //                               variant="outline" 
// //                               size="sm" 
// //                               className="mt-3 rounded-xl"
// //                               onClick={() => {
// //                                 setShowDetailsDialog(false);
// //                                 if (selectedBranch) openManageEmployees(selectedBranch as Branch);
// //                               }}
// //                             >
// //                               <UserPlus className="w-4 h-4 mr-1" />Assign Employees
// //                             </Button>
// //                           )}
// //                         </div>
// //                       )}
// //                     </div>
// //                   </div>

// //                   {/* Notes Section */}
// //                   {(selectedBranch as any).reportsOrNotes && (
// //                     <div className="p-4 rounded-xl bg-muted/40 border border-border/30">
// //                       <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1">
// //                         <FileText className="w-3 h-3" /> Notes & Reports
// //                       </p>
// //                       <p className="text-sm leading-relaxed">{(selectedBranch as any).reportsOrNotes}</p>
// //                     </div>
// //                   )}
// //                 </div>
// //               )}
// //             </ScrollArea>

// //             <div className="px-6 py-4 border-t bg-muted/20">
// //               <Button onClick={() => setShowDetailsDialog(false)} className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl">
// //                 Close
// //               </Button>
// //             </div>
// //           </DialogContent>
// //         </Dialog>

// //         {/* ── Manage Employees Dialog ────────────────────────────────────────── */}
// //         <Dialog open={showEmpDialog} onOpenChange={setShowEmpDialog}>
// //           <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl">
// //             <DialogHeader>
// //               <DialogTitle className="flex items-center gap-2">
// //                 <Users className="w-5 h-5 text-blue-600" />
// //                 Manage Employees — {selectedBranch?.branchName}
// //               </DialogTitle>
// //               <DialogDescription>Assign or remove employees from this branch.</DialogDescription>
// //             </DialogHeader>

// //             <Tabs defaultValue="assigned" className="mt-2">
// //               <TabsList className="w-full rounded-xl bg-muted/50 p-1">
// //                 <TabsTrigger value="assigned" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
// //                   Assigned <Badge variant="secondary" className="ml-2 rounded-full">{(selectedBranch as any)?.employees?.length ?? 0}</Badge>
// //                 </TabsTrigger>
// //                 <TabsTrigger value="available" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
// //                   Available <Badge variant="secondary" className="ml-2 rounded-full">{availableEmployees.length}</Badge>
// //                 </TabsTrigger>
// //               </TabsList>

// //               <TabsContent value="assigned" className="mt-4">
// //                 <ScrollArea className="max-h-96">
// //                   <div className="space-y-2 pr-1">
// //                     {((selectedBranch as any)?.employees?.length ?? 0) > 0 ? (
// //                       (selectedBranch as any).employees.map((emp: EmployeeDTO) => (
// //                         <div key={emp.employeeId} className="flex items-center gap-3 p-3 rounded-xl border border-border/30 bg-white dark:bg-slate-900 hover:shadow-md transition-all">
// //                           <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} className="w-9 h-9" />
// //                           <div className="flex-1 min-w-0">
// //                             <p className="font-semibold text-sm truncate">{emp.firstName} {emp.lastName}</p>
// //                             <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
// //                           </div>
// //                           {canAdmin && (
// //                             <Button variant="outline" size="sm" onClick={() => handleUnassignEmployee(emp.employeeId)} disabled={processing}
// //                               className="shrink-0 text-red-500 hover:bg-red-50 hover:border-red-200 rounded-lg">
// //                               <UserMinus className="w-3.5 h-3.5 mr-1" />Remove
// //                             </Button>
// //                           )}
// //                         </div>
// //                       ))
// //                     ) : (
// //                       <div className="text-center py-12 text-muted-foreground">
// //                         <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
// //                         <p className="text-sm">No employees assigned to this branch yet.</p>
// //                       </div>
// //                     )}
// //                   </div>
// //                 </ScrollArea>
// //               </TabsContent>

// //               <TabsContent value="available" className="mt-4">
// //                 <ScrollArea className="max-h-96">
// //                   <div className="space-y-2 pr-1">
// //                     {availableEmployees.length > 0 ? (
// //                       availableEmployees.map(emp => (
// //                         <div key={emp.employeeId} className="flex items-center gap-3 p-3 rounded-xl border border-border/30 bg-white dark:bg-slate-900 hover:shadow-md transition-all">
// //                           <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} className="w-9 h-9" />
// //                           <div className="flex-1 min-w-0">
// //                             <p className="font-semibold text-sm truncate">{emp.firstName} {emp.lastName}</p>
// //                             <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
// //                           </div>
// //                           {canAdmin && (
// //                             <Button size="sm" onClick={() => handleAssignEmployee(emp.employeeId)} disabled={processing}
// //                               className="shrink-0 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg">
// //                               <UserPlus className="w-3.5 h-3.5 mr-1" />Assign
// //                             </Button>
// //                           )}
// //                         </div>
// //                       ))
// //                     ) : (
// //                       <div className="text-center py-12 text-muted-foreground">
// //                         <UserCheck className="w-10 h-10 mx-auto mb-3 opacity-30" />
// //                         <p className="text-sm">All employees are already assigned.</p>
// //                       </div>
// //                     )}
// //                   </div>
// //                 </ScrollArea>
// //               </TabsContent>
// //             </Tabs>
// //           </DialogContent>
// //         </Dialog>

// //         {/* ── Edit Dialog ────────────────────────────────────────────────────── */}
// //         {canAdmin && (
// //           <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
// //             <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto rounded-2xl">
// //               <DialogHeader>
// //                 <DialogTitle>Edit Branch — {selectedBranch?.branchName}</DialogTitle>
// //               </DialogHeader>
// //               <form onSubmit={handleEdit} className="space-y-4 pt-2">
// //                 <BranchFormFields isEdit />
// //                 <Button type="submit" disabled={processing} className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl">
// //                   {processing ? "Saving…" : "Save Changes"}
// //                 </Button>
// //               </form>
// //             </DialogContent>
// //           </Dialog>
// //         )}
// //       </div>
// //     </TooltipProvider>
// //   );
// // };

// // export default Branches;


// // src/pages/Branches.tsx
// import React, { useState, useEffect, useCallback } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   Building2, Users, MapPin, Plus, Eye, Trash2,
//   X, Phone, Mail, Edit, CheckCircle2, XCircle, UserCheck,
//   Search, Hash, RefreshCw, AlertTriangle, UserPlus, UserMinus,
//   Briefcase, Calendar, CreditCard,
//   Award, Star, Shield, Clock, FileText, User as UserIcon,
//   Mail as MailIcon, Phone as PhoneIcon, MapPin as MapPinIcon,
//   CalendarDays, DollarSign, BadgeCheck, ChevronDown,
// } from "lucide-react";
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
//   DialogDescription,
// } from "@/components/ui/dialog";
// import {
//   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// } from "@/components/ui/select";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Separator } from "@/components/ui/separator";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
// import branchService, {
//   Branch, BranchWithDetails, EmployeeDTO,
// } from "@/services/branchService";
// import employeeService, { Employee } from "@/services/employeeService";
// import { useAuth } from "@/contexts/AuthContext";
// import { useToast } from "@/hooks/use-toast";

// // ─── Design tokens ────────────────────────────────────────────────────────────
// const DARK_BLUE   = "#0f2d5e";
// const MID_BLUE    = "#1a56a0";
// const ACCENT_BLUE = "#2563eb";
// const LIGHT_BLUE  = "#dbeafe";

// // ─── All RITCO Branches ───────────────────────────────────────────────────────
// const RITCO_BRANCHES_DATA = [
//   { name: "Nyabugogo Bus Park", code: "KGL-001", province: "Kigali City" },
//   { name: "Nyamirambo",         code: "KGL-002", province: "Kigali City" },
//   { name: "Nyanza–Kicukiro",    code: "KGL-003", province: "Kigali City" },
//   { name: "Musanze",            code: "NOR-001", province: "Northern Province" },
//   { name: "Gicumbi",            code: "NOR-002", province: "Northern Province" },
//   { name: "Base",               code: "NOR-003", province: "Northern Province" },
//   { name: "Mukamira",           code: "NOR-004", province: "Northern Province" },
//   { name: "Rubavu",             code: "WST-001", province: "Western Province" },
//   { name: "Karongi",            code: "WST-002", province: "Western Province" },
//   { name: "Ngororero",          code: "WST-003", province: "Western Province" },
//   { name: "Rusizi",             code: "WST-004", province: "Western Province" },
//   { name: "Nyamasheke",         code: "WST-005", province: "Western Province" },
//   { name: "Muhanga",            code: "STH-001", province: "Southern Province" },
//   { name: "Ruhango",            code: "STH-002", province: "Southern Province" },
//   { name: "Nyanza",             code: "STH-003", province: "Southern Province" },
//   { name: "Huye",               code: "STH-004", province: "Southern Province" },
//   { name: "Nyamagabe",          code: "STH-005", province: "Southern Province" },
//   { name: "Kamembe",            code: "STH-006", province: "Southern Province" },
//   { name: "Rwamagana",          code: "EST-001", province: "Eastern Province" },
//   { name: "Kayonza",            code: "EST-002", province: "Eastern Province" },
//   { name: "Kagitumba",          code: "EST-003", province: "Eastern Province" },
//   { name: "Nyagatare",          code: "EST-004", province: "Eastern Province" },
//   { name: "Rusumo",             code: "EST-005", province: "Eastern Province" },
// ];

// const PROVINCE_ICONS: Record<string, string> = {
//   "Kigali City":       "🏙️",
//   "Northern Province": "🌄",
//   "Western Province":  "🌊",
//   "Southern Province": "🌾",
//   "Eastern Province":  "🌅",
// };

// const PROVINCE_ORDER = [
//   "Kigali City",
//   "Northern Province",
//   "Western Province",
//   "Southern Province",
//   "Eastern Province",
// ];

// const BRANCHES_BY_PROVINCE: Record<string, typeof RITCO_BRANCHES_DATA> = {};
// RITCO_BRANCHES_DATA.forEach(branch => {
//   if (!BRANCHES_BY_PROVINCE[branch.province]) BRANCHES_BY_PROVINCE[branch.province] = [];
//   BRANCHES_BY_PROVINCE[branch.province].push(branch);
// });

// const getProvince   = (n: string) => RITCO_BRANCHES_DATA.find(b => b.name === n)?.province || "Other";
// const getBranchCode = (n: string) => RITCO_BRANCHES_DATA.find(b => b.name === n)?.code || "";

// // ─── Shared UI primitives ─────────────────────────────────────────────────────

// const BranchCodeBadge = ({ code }: { code: string }) => (
//   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-mono font-bold tracking-wide"
//     style={{ background: LIGHT_BLUE, color: MID_BLUE }}>
//     <Hash className="w-2.5 h-2.5" />{code}
//   </span>
// );

// const StatusBadge = ({ status = "Active" }: { status?: string }) => (
//   <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
//     status === "Active"
//       ? "bg-emerald-50 text-emerald-700 border-emerald-200"
//       : "bg-slate-100 text-slate-500 border-slate-200"
//   }`}>
//     {status === "Active"
//       ? <CheckCircle2 className="w-3 h-3" />
//       : <XCircle className="w-3 h-3" />}
//     {status}
//   </span>
// );

// const EmployeeAvatar = ({
//   profilePicture, firstName, lastName, className = "w-8 h-8",
// }: {
//   profilePicture?: string | null;
//   firstName?: string;
//   lastName?: string;
//   className?: string;
// }) => {
//   const src = profilePicture
//     ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
//     : null;
//   return (
//     <Avatar className={`${className} ring-2 ring-white shadow`}>
//       {src && <AvatarImage src={src} className="object-cover" />}
//       <AvatarFallback className="text-white text-xs font-bold"
//         style={{ background: `linear-gradient(135deg, ${DARK_BLUE}, ${MID_BLUE})` }}>
//         {firstName?.charAt(0) || ""}{lastName?.charAt(0) || ""}
//       </AvatarFallback>
//     </Avatar>
//   );
// };

// // ─── Full Employee Record Card (for Details dialog) ──────────────────────────
// const EmployeeRecordCard: React.FC<{ employee: Employee | EmployeeDTO }> = ({ employee }) => {
//   const [expanded, setExpanded] = useState(false);
//   const fullName = `${employee.firstName || ""} ${employee.lastName || ""}`.trim();

//   return (
//     <div className="rounded-xl border border-blue-100 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
//       {/* Top accent */}
//       <div className="h-1" style={{ background: `linear-gradient(90deg, ${DARK_BLUE}, ${ACCENT_BLUE})` }} />

//       <div className="p-4">
//         {/* Header row */}
//         <div className="flex items-start gap-3">
//           <EmployeeAvatar
//             profilePicture={employee.profilePicture}
//             firstName={employee.firstName}
//             lastName={employee.lastName}
//             className="w-12 h-12 shrink-0"
//           />
//           <div className="flex-1 min-w-0">
//             <div className="flex items-center gap-1.5 flex-wrap">
//               <span className="font-bold text-gray-900 text-sm">{fullName}</span>
//               {employee.status === "Active" && <BadgeCheck className="w-3.5 h-3.5 text-emerald-500" />}
//             </div>
//             <div className="flex flex-wrap gap-1.5 mt-1">
//               {employee.jobTitle && (
//                 <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium">
//                   <Briefcase className="w-2.5 h-2.5" />{employee.jobTitle}
//                 </span>
//               )}
//               {employee.department && (
//                 <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
//                   <Users className="w-2.5 h-2.5" />{employee.department}
//                 </span>
//               )}
//               {employee.employmentType && (
//                 <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
//                   <Clock className="w-2.5 h-2.5" />{employee.employmentType}
//                 </span>
//               )}
//             </div>
//           </div>
//           <div className="flex flex-col items-end gap-1.5 shrink-0">
//             <StatusBadge status={employee.status} />
//             <button
//               onClick={() => setExpanded(e => !e)}
//               className="text-[11px] text-blue-600 hover:underline flex items-center gap-0.5 font-medium"
//             >
//               {expanded ? "Less" : "More"} <ChevronDown className={`w-3 h-3 transition-transform ${expanded ? "rotate-180" : ""}`} />
//             </button>
//           </div>
//         </div>

//         {/* Always-visible quick info */}
//         <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-3 text-xs text-gray-500">
//           {employee.email && (
//             <div className="flex items-center gap-1.5 col-span-2">
//               <MailIcon className="w-3 h-3 text-gray-400 shrink-0" />
//               <span className="truncate">{employee.email}</span>
//             </div>
//           )}
//           {employee.phoneNumber1 && (
//             <div className="flex items-center gap-1.5">
//               <PhoneIcon className="w-3 h-3 text-gray-400 shrink-0" />
//               <span>{employee.phoneNumber1}</span>
//             </div>
//           )}
//           {employee.startDate && (
//             <div className="flex items-center gap-1.5">
//               <Calendar className="w-3 h-3 text-gray-400 shrink-0" />
//               <span>Since {new Date(employee.startDate).toLocaleDateString()}</span>
//             </div>
//           )}
//         </div>

//         {/* Expanded section */}
//         {expanded && (
//           <>
//             <Separator className="my-3" />
//             <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-gray-600">
//               {employee.gender && (
//                 <div><span className="text-gray-400 block">Gender</span><span className="font-semibold">{employee.gender}</span></div>
//               )}
//               {employee.dateOfBirth && (
//                 <div><span className="text-gray-400 block">Date of Birth</span><span className="font-semibold">{new Date(employee.dateOfBirth).toLocaleDateString()}</span></div>
//               )}
//               {employee.nationalId && (
//                 <div><span className="text-gray-400 block">National ID</span><span className="font-semibold">{employee.nationalId}</span></div>
//               )}
//               {employee.employeeCode && (
//                 <div><span className="text-gray-400 block">Employee Code</span><span className="font-semibold">{employee.employeeCode}</span></div>
//               )}
//               {(employee as Employee).cityOfResidence && (
//                 <div><span className="text-gray-400 block">City</span><span className="font-semibold">{(employee as Employee).cityOfResidence}</span></div>
//               )}
//               {(employee as Employee).residentialAddress && (
//                 <div className="col-span-2"><span className="text-gray-400 block">Address</span><span className="font-semibold">{(employee as Employee).residentialAddress}</span></div>
//               )}
//               {employee.basicSalary !== undefined && employee.basicSalary > 0 && (
//                 <div className="col-span-2 mt-1 p-2 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center gap-2">
//                   <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
//                   <span className="text-emerald-700 font-bold">RWF {employee.basicSalary.toLocaleString()}</span>
//                   {(employee as Employee).allowances && (employee as Employee).allowances! > 0 && (
//                     <span className="text-emerald-500 text-[11px]">+ RWF {(employee as Employee).allowances!.toLocaleString()} allowances</span>
//                   )}
//                 </div>
//               )}
//             </div>

//             {(employee.nextOfKinName || employee.nextOfKinPhone) && (
//               <>
//                 <Separator className="my-3" />
//                 <div className="rounded-lg bg-amber-50 border border-amber-100 p-3">
//                   <p className="text-[11px] font-bold text-amber-700 flex items-center gap-1 mb-2">
//                     <Shield className="w-3 h-3" /> Emergency Contact
//                   </p>
//                   <div className="grid grid-cols-2 gap-1 text-xs text-gray-600">
//                     {employee.nextOfKinName && <span>👤 {employee.nextOfKinName}</span>}
//                     {employee.nextOfKinRelationship && <span>📌 {employee.nextOfKinRelationship}</span>}
//                     {employee.nextOfKinPhone && <span className="col-span-2">📞 {employee.nextOfKinPhone}</span>}
//                   </div>
//                 </div>
//               </>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// // ─── Manager Picker ───────────────────────────────────────────────────────────
// const ManagerPicker: React.FC<{
//   employees: Employee[]; selectedId: string; selectedName: string;
//   onSelect: (id: string, name: string) => void;
// }> = ({ employees, selectedId, selectedName, onSelect }) => {
//   const [open, setOpen] = useState(false);
//   const [query, setQuery] = useState("");
//   const filtered = employees.filter(emp =>
//     `${emp.firstName} ${emp.lastName} ${emp.jobTitle ?? ""} ${emp.department ?? ""}`.toLowerCase().includes(query.toLowerCase())
//   );
//   const selected = selectedId ? employees.find(e => String(e.employeeId) === selectedId) : null;
//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>
//         <button type="button" className="w-full flex items-center gap-3 px-3 py-2 rounded-xl border border-input bg-background text-sm hover:bg-muted/50 transition-all text-left shadow-sm">
//           {selected ? (
//             <>
//               <EmployeeAvatar profilePicture={selected.profilePicture} firstName={selected.firstName} lastName={selected.lastName} className="w-7 h-7 shrink-0" />
//               <div className="flex-1 min-w-0">
//                 <p className="font-medium truncate">{selected.firstName} {selected.lastName}</p>
//                 {selected.jobTitle && <p className="text-xs text-muted-foreground truncate">{selected.jobTitle}</p>}
//               </div>
//               <span role="button" onClick={e => { e.stopPropagation(); onSelect("", ""); }} className="ml-auto text-muted-foreground hover:text-foreground"><X className="w-3.5 h-3.5" /></span>
//             </>
//           ) : (
//             <><UserCheck className="w-4 h-4 text-muted-foreground shrink-0" /><span className="text-muted-foreground">{selectedName || "Select from existing employees…"}</span></>
//           )}
//         </button>
//       </DialogTrigger>
//       <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden rounded-2xl">
//         <DialogHeader className="px-4 pt-4 pb-3 border-b" style={{ background: `linear-gradient(135deg, ${DARK_BLUE}10, white)` }}>
//           <DialogTitle className="text-sm font-semibold flex items-center gap-2">
//             <UserCheck className="w-4 h-4" style={{ color: MID_BLUE }} /> Select Branch Manager
//           </DialogTitle>
//         </DialogHeader>
//         <div className="px-3 py-2 border-b">
//           <div className="relative">
//             <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
//             <Input autoFocus placeholder="Search employees…" value={query} onChange={e => setQuery(e.target.value)} className="pl-8 h-8 text-sm rounded-lg" />
//           </div>
//         </div>
//         <ScrollArea className="max-h-72">
//           <div className="py-1">
//             {filtered.length === 0 ? (
//               <p className="text-sm text-muted-foreground text-center py-6">No employees found.</p>
//             ) : filtered.map(emp => (
//               <button key={emp.employeeId} type="button"
//                 onClick={() => { onSelect(String(emp.employeeId), `${emp.firstName} ${emp.lastName}`); setOpen(false); setQuery(""); }}
//                 className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted/60 transition-colors ${String(emp.employeeId) === selectedId ? "bg-blue-50" : ""}`}>
//                 <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} className="w-8 h-8 shrink-0" />
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-medium truncate">{emp.firstName} {emp.lastName}</p>
//                   <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
//                 </div>
//                 {String(emp.employeeId) === selectedId && <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: MID_BLUE }} />}
//               </button>
//             ))}
//           </div>
//         </ScrollArea>
//         <div className="px-4 py-2.5 border-t bg-muted/30">
//           <p className="text-xs text-muted-foreground flex items-center gap-1.5"><MailIcon className="w-3 h-3" />A notification email will be sent to the selected manager.</p>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// const emptyForm = {
//   branchName: "", location: "", manager: "", managerId: "",
//   phone: "", email: "", status: "Active", reportsOrNotes: "",
// };

// // ─── Main Component ───────────────────────────────────────────────────────────
// const Branches = () => {
//   const { user } = useAuth();
//   const { toast } = useToast();
//   const [branches, setBranches]         = useState<Branch[]>([]);
//   const [employees, setEmployees]       = useState<Employee[]>([]);
//   const [loading, setLoading]           = useState(true);
//   const [searchTerm, setSearchTerm]     = useState("");
//   const [showCreateDialog, setShowCreateDialog] = useState(false);
//   const [showEditDialog, setShowEditDialog]     = useState(false);
//   const [showDetailsDialog, setShowDetailsDialog] = useState(false);
//   const [showEmpDialog, setShowEmpDialog]         = useState(false);
//   const [selectedBranch, setSelectedBranch]       = useState<BranchWithDetails | null>(null);
//   const [branchEmployees, setBranchEmployees]     = useState<Employee[]>([]);
//   const [availableEmployees, setAvailableEmployees] = useState<EmployeeDTO[]>([]);
//   const [processing, setProcessing]     = useState(false);
//   const [formData, setFormData]         = useState({ ...emptyForm });
//   const canAdmin = user?.role === "admin";

//   // ─── Fetch ──────────────────────────────────────────────────────────────────
//   const fetchBranchesData = useCallback(async () => {
//     try {
//       setLoading(true);
//       let branchData: Branch[] = [];
//       let empData: Employee[] = [];
//       try {
//         branchData = await branchService.getAllBranches();
//       } catch {
//         branchData = [
//           { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
//           { branchId: 30004, branchName: "Nyamirambo",         branchCode: "KGL-002", location: "Kigali City", status: "Active" },
//           { branchId: 1,     branchName: "Musanze",            branchCode: "NOR-001", location: "Northern Province", status: "Active" },
//           { branchId: 2,     branchName: "Rubavu",             branchCode: "WST-001", location: "Western Province", status: "Active" },
//         ];
//       }
//       try { empData = await employeeService.getAllEmployees(); } catch { empData = []; }

//       const countByBranch = empData.reduce((acc, emp) => {
//         if (emp.branchId) acc[emp.branchId] = (acc[emp.branchId] || 0) + 1;
//         return acc;
//       }, {} as Record<number, number>);

//       setBranches(branchData.map(b => ({ ...b, totalEmployees: countByBranch[b.branchId || 0] || 0 })));
//       setEmployees(empData);
//     } catch (err: any) {
//       toast({ title: "Error", description: err.message || "Failed to load data", variant: "destructive" });
//     } finally { setLoading(false); }
//   }, [toast]);

//   useEffect(() => { fetchBranchesData(); }, [fetchBranchesData]);

//   const handleManagerSelect = (managerId: string, managerName: string) => {
//     setFormData(f => ({ ...f, managerId, manager: managerName }));
//   };

//   // ─── CRUD ────────────────────────────────────────────────────────────────────
//   const handleCreate = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!formData.branchName) { toast({ title: "Required", description: "Select a branch name", variant: "destructive" }); return; }
//     if (employees.length === 0) { toast({ title: "Cannot Create Branch", description: "Add employees first.", variant: "destructive" }); return; }
//     try {
//       setProcessing(true);
//       const newBranch = await branchService.createBranch({
//         branchName: formData.branchName, branchCode: getBranchCode(formData.branchName),
//         location: formData.location, manager: formData.manager,
//         phone: formData.phone, email: formData.email,
//         status: formData.status, reportsOrNotes: formData.reportsOrNotes,
//       });
//       toast({ title: "Branch Created", description: `${formData.branchName} added successfully.` });
//       setFormData({ ...emptyForm });
//       setShowCreateDialog(false);
//       await fetchBranchesData();
//       if (newBranch.branchId) {
//         const details = await branchService.getBranchDetails(newBranch.branchId);
//         setSelectedBranch(details);
//         const empList = await branchService.getAvailableEmployees();
//         setAvailableEmployees(empList);
//         setShowEmpDialog(true);
//       }
//     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
//     finally { setProcessing(false); }
//   };

//   const openEdit = (branch: Branch) => {
//     setFormData({ branchName: branch.branchName || "", location: branch.location || "", manager: branch.manager || "", managerId: "", phone: branch.phone || "", email: branch.email || "", status: branch.status || "Active", reportsOrNotes: (branch as any).reportsOrNotes || "" });
//     setSelectedBranch(branch as BranchWithDetails);
//     setShowEditDialog(true);
//   };

//   const handleEdit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!selectedBranch?.branchId) return;
//     try {
//       setProcessing(true);
//       await branchService.updateBranch(selectedBranch.branchId, {
//         branchName: formData.branchName, branchCode: getBranchCode(formData.branchName) || selectedBranch.branchCode,
//         location: formData.location, manager: formData.manager,
//         phone: formData.phone, email: formData.email,
//         status: formData.status, reportsOrNotes: formData.reportsOrNotes,
//       });
//       toast({ title: "Branch updated" });
//       setShowEditDialog(false);
//       await fetchBranchesData();
//     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
//     finally { setProcessing(false); }
//   };

//   const handleDelete = async (branchId: number | undefined, name: string) => {
//     if (!branchId) return;
//     const branch = branches.find(b => b.branchId === branchId);
//     if (branch && (branch.totalEmployees || 0) > 0) {
//       toast({ title: "Cannot Delete", description: `Reassign the ${branch.totalEmployees} employee(s) first.`, variant: "destructive" }); return;
//     }
//     if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
//     try {
//       setProcessing(true);
//       await branchService.deleteBranch(branchId);
//       toast({ title: "Deleted", description: `${name} removed.` });
//       await fetchBranchesData();
//     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
//     finally { setProcessing(false); }
//   };

//   // ─── View Details — loads ALL employee full records for this branch ──────────
//   const handleViewDetails = async (branch: Branch) => {
//     if (!branch.branchId) return;
//     try {
//       const details = await branchService.getBranchDetails(branch.branchId);
//       // Get full employee records from the full employee list, matched by branchId
//       const allEmployees = await employeeService.getAllEmployees();
//       const matched = allEmployees.filter(emp => emp.branchId === branch.branchId);
//       setSelectedBranch(details);
//       setBranchEmployees(matched);
//       setShowDetailsDialog(true);
//     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
//   };

//   const openManageEmployees = async (branch: Branch) => {
//     if (!branch.branchId) return;
//     try {
//       const [empList, details] = await Promise.all([
//         branchService.getAvailableEmployees(),
//         branchService.getBranchDetails(branch.branchId),
//       ]);
//       setAvailableEmployees(empList);
//       setSelectedBranch(details);
//       setShowEmpDialog(true);
//     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
//   };

//   const handleAssignEmployee = async (employeeId: number | undefined) => {
//     if (!selectedBranch?.branchId || !employeeId) return;
//     try {
//       setProcessing(true);
//       await branchService.assignEmployeeToBranch(selectedBranch.branchId, employeeId);
//       const updated = await branchService.getBranchDetails(selectedBranch.branchId);
//       setSelectedBranch(updated);
//       setAvailableEmployees(prev => prev.filter(e => e.employeeId !== employeeId));
//       await fetchBranchesData();
//       toast({ title: "Employee assigned" });
//     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
//     finally { setProcessing(false); }
//   };

//   const handleUnassignEmployee = async (employeeId: number | undefined) => {
//     if (!selectedBranch?.branchId || !employeeId) return;
//     try {
//       setProcessing(true);
//       await branchService.unassignEmployeeFromBranch(selectedBranch.branchId, employeeId);
//       const [updated, empList] = await Promise.all([
//         branchService.getBranchDetails(selectedBranch.branchId),
//         branchService.getAvailableEmployees(),
//       ]);
//       setSelectedBranch(updated);
//       setAvailableEmployees(empList);
//       await fetchBranchesData();
//       toast({ title: "Employee removed from branch" });
//     } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
//     finally { setProcessing(false); }
//   };

//   // ─── Derived ─────────────────────────────────────────────────────────────────
//   const emptyBranches = branches.filter(b => (b.totalEmployees || 0) === 0);
//   // Only branches WITH employees are shown in the main grid
//   const filtered = branches.filter(b =>
//     (b.totalEmployees || 0) > 0 && (
//       b.branchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       b.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       b.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       (b.branchCode || "").toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   // ─── Form helpers ─────────────────────────────────────────────────────────────
//   const BranchNameSelect = ({ isEdit = false }: { isEdit?: boolean }) =>
//     isEdit ? (
//       <Input value={formData.branchName} onChange={e => setFormData(f => ({ ...f, branchName: e.target.value }))} className="rounded-xl" />
//     ) : (
//       <Select value={formData.branchName} onValueChange={n => setFormData(f => ({ ...f, branchName: n, location: getProvince(n) }))}>
//         <SelectTrigger className="rounded-xl"><SelectValue placeholder="Choose a branch…" /></SelectTrigger>
//         <SelectContent className="max-h-72">
//           {PROVINCE_ORDER.map(province => {
//             const list = BRANCHES_BY_PROVINCE[province];
//             if (!list?.length) return null;
//             return (
//               <React.Fragment key={province}>
//                 <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/60 flex items-center gap-1.5 sticky top-0 z-10">
//                   <span>{PROVINCE_ICONS[province]}</span><span>{province}</span>
//                 </div>
//                 {list.map(branch => (
//                   <SelectItem key={branch.name} value={branch.name} className="pl-6">
//                     <span className="flex items-center gap-2">{branch.name}<BranchCodeBadge code={branch.code} /></span>
//                   </SelectItem>
//                 ))}
//               </React.Fragment>
//             );
//           })}
//         </SelectContent>
//       </Select>
//     );

//   const BranchFormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
//     <div className="space-y-4">
//       <div className="space-y-1.5"><Label>{isEdit ? "Branch Name" : "Select RITCO Branch *"}</Label><BranchNameSelect isEdit={isEdit} /></div>
//       {formData.branchName && (
//         <div className="space-y-1.5">
//           <Label>Branch Code</Label>
//           <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-input bg-muted/40">
//             <Hash className="w-4 h-4 shrink-0" style={{ color: MID_BLUE }} />
//             <BranchCodeBadge code={getBranchCode(formData.branchName)} />
//             <span className="text-xs text-muted-foreground ml-1">(auto-assigned)</span>
//           </div>
//         </div>
//       )}
//       <div className="space-y-1.5">
//         <Label>Province / Location</Label>
//         <Input value={formData.location} readOnly={!isEdit} onChange={e => setFormData(f => ({ ...f, location: e.target.value }))} className={`rounded-xl ${!isEdit ? "bg-muted text-muted-foreground" : ""}`} placeholder="Province" />
//       </div>
//       <div className="space-y-1.5">
//         <Label className="flex items-center gap-1.5"><UserCheck className="w-4 h-4 text-primary" />Branch Manager</Label>
//         <ManagerPicker employees={employees} selectedId={formData.managerId} selectedName={formData.manager} onSelect={handleManagerSelect} />
//         <p className="text-xs text-muted-foreground">A notification email will be sent on save.</p>
//       </div>
//       <div className="grid grid-cols-2 gap-4">
//         <div className="space-y-1.5"><Label>Phone</Label><Input placeholder="+250…" value={formData.phone} onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))} className="rounded-xl" /></div>
//         <div className="space-y-1.5"><Label>Email</Label><Input type="email" placeholder="branch@ritco.rw" value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} className="rounded-xl" /></div>
//       </div>
//       <div className="space-y-1.5">
//         <Label>Status</Label>
//         <Select value={formData.status} onValueChange={val => setFormData(f => ({ ...f, status: val }))}>
//           <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
//           <SelectContent><SelectItem value="Active">Active</SelectItem><SelectItem value="Inactive">Inactive</SelectItem></SelectContent>
//         </Select>
//       </div>
//       <div className="space-y-1.5"><Label>Notes / Reports</Label><Textarea placeholder="Any additional notes…" rows={2} value={formData.reportsOrNotes} onChange={e => setFormData(f => ({ ...f, reportsOrNotes: e.target.value }))} className="rounded-xl" /></div>
//       {!isEdit && employees.length === 0 && (
//         <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200">
//           <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
//           <p className="text-xs text-amber-700">No employees exist. Please add employees first.</p>
//         </div>
//       )}
//     </div>
//   );

//   if (loading) return (
//     <div className="flex items-center justify-center h-96">
//       <div className="text-center space-y-3">
//         <div className="w-10 h-10 border-4 border-t-transparent rounded-full animate-spin mx-auto" style={{ borderColor: `${MID_BLUE} transparent transparent transparent` }} />
//         <p className="text-muted-foreground text-sm">Loading branches…</p>
//       </div>
//     </div>
//   );

//   const primaryBtnStyle = { background: `linear-gradient(135deg, ${DARK_BLUE}, ${MID_BLUE})` };

//   return (
//     <TooltipProvider>
//       <div className="space-y-6 p-1">

//         {/* ── Header ─────────────────────────────────────────────────────────── */}
//         <div className="flex items-center justify-between flex-wrap gap-3">
//           <div>
//             <h1 className="text-2xl font-black flex items-center gap-2.5 text-gray-900">
//               <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md" style={primaryBtnStyle}>
//                 <Building2 className="w-5 h-5 text-white" />
//               </div>
//               Branches
//             </h1>
//             <p className="text-muted-foreground mt-1 text-sm">
//               RITCO branches with active employees · {filtered.length} shown
//             </p>
//           </div>
//           <div className="flex gap-2">
//             {canAdmin && (
//               <Button variant="outline" size="sm" onClick={fetchBranchesData} disabled={loading} className="rounded-xl">
//                 <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />Refresh
//               </Button>
//             )}
//             {canAdmin && (
//               <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
//                 <DialogTrigger asChild>
//                   <Button
//                     className="rounded-xl text-white border-0 shadow-lg"
//                     style={primaryBtnStyle}
//                     disabled={employees.length === 0}
//                   >
//                     <Plus className="w-4 h-4 mr-2" />Add Branch
//                   </Button>
//                 </DialogTrigger>
//                 <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto rounded-2xl">
//                   <DialogHeader>
//                     <DialogTitle>Create New Branch</DialogTitle>
//                     <DialogDescription>Branches can only be created when employees exist.</DialogDescription>
//                   </DialogHeader>
//                   <form onSubmit={handleCreate} className="space-y-4 pt-2">
//                     <BranchFormFields />
//                     <Button type="submit" disabled={processing || !formData.branchName || employees.length === 0}
//                       className="w-full text-white border-0 rounded-xl" style={primaryBtnStyle}>
//                       {processing ? "Creating…" : "Create Branch"}
//                     </Button>
//                   </form>
//                 </DialogContent>
//               </Dialog>
//             )}
//           </div>
//         </div>

//         {/* ── Empty-branch warning ───────────────────────────────────────────── */}
//         {emptyBranches.length > 0 && (
//           <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 shadow-sm">
//             <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
//             <div className="flex-1">
//               <p className="text-sm font-semibold text-amber-800">Branches Without Employees ({emptyBranches.length})</p>
//               <p className="text-xs text-amber-700">
//                 {emptyBranches.map(b => b.branchName).join(", ")} — not shown until employees are assigned.
//               </p>
//             </div>
//           </div>
//         )}

//         {/* ── Search ────────────────────────────────────────────────────────── */}
//         <div className="flex gap-2">
//           <div className="relative flex-1">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//             <Input
//               placeholder="Search by name, location, manager, or code…"
//               value={searchTerm}
//               onChange={e => setSearchTerm(e.target.value)}
//               className="pl-9 rounded-xl"
//             />
//           </div>
//           {searchTerm && (
//             <Button variant="outline" onClick={() => setSearchTerm("")} className="px-3 rounded-xl">
//               <X className="w-4 h-4" />
//             </Button>
//           )}
//         </div>

//         {/* ── Branch Cards ──────────────────────────────────────────────────── */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
//           {filtered.length > 0 ? filtered.map(branch => (
//             <Card key={branch.branchId}
//               className="border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group bg-white rounded-2xl">
//               {/* Dark blue top bar */}
//               <div className="h-2 w-full" style={primaryBtnStyle} />

//               <CardHeader className="pb-3 pt-4">
//                 <div className="flex items-start justify-between gap-2">
//                   <div className="space-y-1 flex-1 min-w-0">
//                     <div className="flex items-center gap-2 flex-wrap">
//                       <CardTitle className="text-base font-black text-gray-900 group-hover:transition-colors" style={{ transition: "color .2s" }}
//                         onMouseEnter={e => (e.currentTarget.style.color = MID_BLUE)}
//                         onMouseLeave={e => (e.currentTarget.style.color = "")}>
//                         {branch.branchName}
//                       </CardTitle>
//                       <BranchCodeBadge code={branch.branchCode || getBranchCode(branch.branchName || "")} />
//                     </div>
//                     <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
//                       <MapPin className="w-3.5 h-3.5 shrink-0" />
//                       {branch.location || "Location not set"}
//                     </div>
//                     {branch.manager && (
//                       <div className="flex items-center gap-2 mt-1.5 p-1.5 bg-blue-50 rounded-lg -ml-1">
//                         {(() => {
//                           const mgr = employees.find(e => `${e.firstName} ${e.lastName}` === branch.manager);
//                           return mgr
//                             ? <EmployeeAvatar profilePicture={mgr.profilePicture} firstName={mgr.firstName} lastName={mgr.lastName} className="w-5 h-5" />
//                             : null;
//                         })()}
//                         <p className="text-xs text-muted-foreground">
//                           Manager: <span className="font-semibold text-gray-800">{branch.manager}</span>
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                   <StatusBadge status={branch.status} />
//                 </div>
//               </CardHeader>

//               <CardContent>
//                 {/* Employee count */}
//                 <div className="p-3 rounded-xl border mb-4"
//                   style={{ background: `${DARK_BLUE}08`, borderColor: `${MID_BLUE}30` }}>
//                   <div className="flex items-center justify-between mb-1.5">
//                     <div className="flex items-center gap-2">
//                       <Users className="w-4 h-4" style={{ color: MID_BLUE }} />
//                       <span className="text-xs font-medium text-muted-foreground">Employees</span>
//                     </div>
//                     <span className="text-2xl font-black" style={{ color: DARK_BLUE }}>
//                       {branch.totalEmployees || 0}
//                     </span>
//                   </div>
//                   <div className="w-full h-1.5 bg-blue-100 rounded-full overflow-hidden">
//                     <div
//                       className="h-full rounded-full transition-all duration-700"
//                       style={{
//                         width: `${Math.min(100, ((branch.totalEmployees || 0) / 20) * 100)}%`,
//                         background: `linear-gradient(90deg, ${DARK_BLUE}, ${ACCENT_BLUE})`,
//                       }}
//                     />
//                   </div>
//                 </div>

//                 {branch.phone && (
//                   <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
//                     <Phone className="w-3 h-3" />{branch.phone}
//                   </div>
//                 )}
//                 {branch.email && (
//                   <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
//                     <Mail className="w-3 h-3" />{branch.email}
//                   </div>
//                 )}

//                 {/* Action buttons */}
//                 <div className="flex gap-2 mt-2">
//                   <Tooltip>
//                     <TooltipTrigger asChild>
//                       <Button variant="outline" size="sm" className="flex-1 rounded-xl transition-all hover:text-white border-blue-200 hover:border-0"
//                         style={{ "--hover-bg": MID_BLUE } as any}
//                         onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = MID_BLUE; (e.currentTarget as HTMLButtonElement).style.color = "white"; }}
//                         onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = ""; (e.currentTarget as HTMLButtonElement).style.color = ""; }}
//                         onClick={() => handleViewDetails(branch)}>
//                         <Eye className="w-4 h-4 mr-1" />Details
//                       </Button>
//                     </TooltipTrigger>
//                     <TooltipContent>View all employee records</TooltipContent>
//                   </Tooltip>

//                   {canAdmin && (
//                     <>
//                       <Tooltip>
//                         <TooltipTrigger asChild>
//                           <Button variant="outline" size="sm" className="rounded-xl hover:bg-teal-50 hover:border-teal-200" onClick={() => openManageEmployees(branch)}>
//                             <Users className="w-4 h-4" />
//                           </Button>
//                         </TooltipTrigger>
//                         <TooltipContent>Manage employees</TooltipContent>
//                       </Tooltip>

//                       <Tooltip>
//                         <TooltipTrigger asChild>
//                           <Button variant="outline" size="sm" className="rounded-xl hover:bg-amber-50 hover:border-amber-200" onClick={() => openEdit(branch)}>
//                             <Edit className="w-4 h-4" />
//                           </Button>
//                         </TooltipTrigger>
//                         <TooltipContent>Edit branch</TooltipContent>
//                       </Tooltip>

//                       <Tooltip>
//                         <TooltipTrigger asChild>
//                           <Button variant="outline" size="sm" className="rounded-xl hover:bg-red-50 hover:border-red-200 hover:text-red-600"
//                             disabled={processing || (branch.totalEmployees || 0) > 0}
//                             onClick={() => handleDelete(branch.branchId, branch.branchName || "")}>
//                             <Trash2 className="w-4 h-4" />
//                           </Button>
//                         </TooltipTrigger>
//                         <TooltipContent>
//                           {(branch.totalEmployees || 0) > 0 ? "Cannot delete — has employees" : "Delete branch"}
//                         </TooltipContent>
//                       </Tooltip>
//                     </>
//                   )}
//                 </div>
//               </CardContent>
//             </Card>
//           )) : (
//             <div className="col-span-full text-center py-16">
//               <Building2 className="w-10 h-10 mx-auto mb-3 opacity-30" />
//               <p className="text-muted-foreground font-medium">
//                 {searchTerm ? "No branches match your search" : "No branches with employees found"}
//               </p>
//               {!searchTerm && canAdmin && employees.length > 0 && (
//                 <Button onClick={() => setShowCreateDialog(true)} className="mt-4 text-white border-0 rounded-xl" style={primaryBtnStyle}>
//                   <Plus className="w-4 h-4 mr-2" />Create First Branch
//                 </Button>
//               )}
//               {!searchTerm && employees.length === 0 && (
//                 <p className="text-sm text-muted-foreground mt-2">Add employees first before creating branches.</p>
//               )}
//             </div>
//           )}
//         </div>

//         {/* ══════════════════════════════════════════════════════════════════════
//             Details Dialog — shows ALL full employee records for this branch
//         ══════════════════════════════════════════════════════════════════════ */}
//         <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
//           <DialogContent className="max-w-3xl max-h-[88vh] overflow-hidden flex flex-col rounded-2xl p-0">

//             {/* Dialog header with dark blue gradient */}
//             <div className="px-6 pt-5 pb-4 text-white" style={primaryBtnStyle}>
//               <div className="flex items-start justify-between gap-3">
//                 <div>
//                   <div className="flex items-center gap-2 flex-wrap">
//                     <Building2 className="w-5 h-5 opacity-80" />
//                     <h2 className="text-xl font-black">{selectedBranch?.branchName}</h2>
//                     {selectedBranch?.branchCode && (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/20 text-white text-xs font-mono font-bold">
//                         <Hash className="w-2.5 h-2.5" />{selectedBranch.branchCode}
//                       </span>
//                     )}
//                   </div>
//                   <div className="flex items-center gap-1.5 mt-1 text-blue-100 text-sm">
//                     <MapPinIcon className="w-3.5 h-3.5" />
//                     {selectedBranch?.location || "Location not set"}
//                   </div>
//                 </div>
//                 <button onClick={() => setShowDetailsDialog(false)}
//                   className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors shrink-0">
//                   <X className="w-4 h-4 text-white" />
//                 </button>
//               </div>

//               {/* Stats row */}
//               <div className="grid grid-cols-3 gap-3 mt-4">
//                 <div className="bg-white/10 rounded-xl p-3 text-center">
//                   <p className="text-2xl font-black text-white">{branchEmployees.length}</p>
//                   <p className="text-xs text-blue-200 mt-0.5">Employees</p>
//                 </div>
//                 <div className="bg-white/10 rounded-xl p-3 text-center">
//                   <p className="text-2xl font-black text-white">
//                     {branchEmployees.filter(e => e.status === "Active").length}
//                   </p>
//                   <p className="text-xs text-blue-200 mt-0.5">Active</p>
//                 </div>
//                 <div className="bg-white/10 rounded-xl p-3 text-center">
//                   <StatusBadge status={selectedBranch?.status} />
//                   <p className="text-xs text-blue-200 mt-1">Branch Status</p>
//                 </div>
//               </div>
//             </div>

//             <ScrollArea className="flex-1 px-6 py-5">
//               {selectedBranch && (
//                 <div className="space-y-6">

//                   {/* Branch contact info */}
//                   {(selectedBranch.phone || selectedBranch.email) && (
//                     <div className="flex flex-wrap gap-3">
//                       {selectedBranch.phone && (
//                         <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
//                           <Phone className="w-3.5 h-3.5 text-gray-400" />{selectedBranch.phone}
//                         </div>
//                       )}
//                       {selectedBranch.email && (
//                         <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
//                           <Mail className="w-3.5 h-3.5 text-gray-400" />{selectedBranch.email}
//                         </div>
//                       )}
//                     </div>
//                   )}

//                   {/* Manager section */}
//                   {selectedBranch.manager && (
//                     <div className="p-4 rounded-xl border border-amber-100 bg-amber-50">
//                       <p className="text-xs font-bold text-amber-700 mb-2 flex items-center gap-1">
//                         <Star className="w-3 h-3" /> Branch Manager
//                       </p>
//                       <div className="flex items-center gap-3">
//                         {(() => {
//                           const mgr = employees.find(e => `${e.firstName} ${e.lastName}` === selectedBranch.manager);
//                           return mgr
//                             ? <EmployeeAvatar profilePicture={mgr.profilePicture} firstName={mgr.firstName} lastName={mgr.lastName} className="w-10 h-10" />
//                             : <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={primaryBtnStyle}>{selectedBranch.manager.charAt(0)}</div>;
//                         })()}
//                         <div>
//                           <p className="font-bold text-gray-900">{selectedBranch.manager}</p>
//                           <p className="text-xs text-muted-foreground">Responsible for branch operations</p>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {/* ── Full Employee Records ───────────────────────────────── */}
//                   <div>
//                     <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-4">
//                       <Users className="w-4 h-4" style={{ color: MID_BLUE }} />
//                       Employee Records
//                       <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-white text-[10px] font-bold" style={primaryBtnStyle}>
//                         {branchEmployees.length}
//                       </span>
//                     </h3>

//                     {branchEmployees.length > 0 ? (
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                         {branchEmployees.map(emp => (
//                           <EmployeeRecordCard key={emp.employeeId} employee={emp} />
//                         ))}
//                       </div>
//                     ) : (
//                       <div className="text-center py-12 rounded-xl bg-gray-50 border border-dashed border-gray-200">
//                         <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
//                         <p className="text-sm text-muted-foreground">No employees assigned to this branch yet</p>
//                         {canAdmin && (
//                           <Button variant="outline" size="sm" className="mt-3 rounded-xl"
//                             onClick={() => { setShowDetailsDialog(false); if (selectedBranch) openManageEmployees(selectedBranch as Branch); }}>
//                             <UserPlus className="w-4 h-4 mr-1" />Assign Employees
//                           </Button>
//                         )}
//                       </div>
//                     )}
//                   </div>

//                   {/* Notes */}
//                   {(selectedBranch as any).reportsOrNotes && (
//                     <div className="p-4 rounded-xl bg-muted/40 border border-border/30">
//                       <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1">
//                         <FileText className="w-3 h-3" /> Notes & Reports
//                       </p>
//                       <p className="text-sm leading-relaxed">{(selectedBranch as any).reportsOrNotes}</p>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </ScrollArea>

//             <div className="px-6 py-4 border-t bg-gray-50/80 flex gap-2">
//               {canAdmin && selectedBranch && (
//                 <Button variant="outline" size="sm" className="rounded-xl"
//                   onClick={() => { setShowDetailsDialog(false); openManageEmployees(selectedBranch as Branch); }}>
//                   <Users className="w-4 h-4 mr-1.5" />Manage Employees
//                 </Button>
//               )}
//               <Button className="flex-1 text-white border-0 rounded-xl" style={primaryBtnStyle}
//                 onClick={() => setShowDetailsDialog(false)}>
//                 Close
//               </Button>
//             </div>
//           </DialogContent>
//         </Dialog>

//         {/* ── Manage Employees Dialog ─────────────────────────────────────────── */}
//         <Dialog open={showEmpDialog} onOpenChange={setShowEmpDialog}>
//           <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl">
//             <DialogHeader>
//               <DialogTitle className="flex items-center gap-2">
//                 <Users className="w-5 h-5" style={{ color: MID_BLUE }} />
//                 Manage Employees — {selectedBranch?.branchName}
//               </DialogTitle>
//               <DialogDescription>Assign or remove employees from this branch.</DialogDescription>
//             </DialogHeader>

//             <Tabs defaultValue="assigned" className="mt-2">
//               <TabsList className="w-full rounded-xl bg-muted/50 p-1">
//                 <TabsTrigger value="assigned" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
//                   Assigned <Badge variant="secondary" className="ml-2 rounded-full">{(selectedBranch as any)?.employees?.length ?? 0}</Badge>
//                 </TabsTrigger>
//                 <TabsTrigger value="available" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
//                   Available <Badge variant="secondary" className="ml-2 rounded-full">{availableEmployees.length}</Badge>
//                 </TabsTrigger>
//               </TabsList>

//               <TabsContent value="assigned" className="mt-4">
//                 <ScrollArea className="max-h-96">
//                   <div className="space-y-2 pr-1">
//                     {((selectedBranch as any)?.employees?.length ?? 0) > 0 ? (
//                       (selectedBranch as any).employees.map((emp: EmployeeDTO) => (
//                         <div key={emp.employeeId} className="flex items-center gap-3 p-3 rounded-xl border border-border/30 bg-white hover:shadow-md transition-all">
//                           <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} className="w-9 h-9" />
//                           <div className="flex-1 min-w-0">
//                             <p className="font-semibold text-sm truncate">{emp.firstName} {emp.lastName}</p>
//                             <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
//                           </div>
//                           {canAdmin && (
//                             <Button variant="outline" size="sm" onClick={() => handleUnassignEmployee(emp.employeeId)} disabled={processing}
//                               className="shrink-0 text-red-500 hover:bg-red-50 hover:border-red-200 rounded-lg">
//                               <UserMinus className="w-3.5 h-3.5 mr-1" />Remove
//                             </Button>
//                           )}
//                         </div>
//                       ))
//                     ) : (
//                       <div className="text-center py-12 text-muted-foreground">
//                         <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
//                         <p className="text-sm">No employees assigned to this branch yet.</p>
//                       </div>
//                     )}
//                   </div>
//                 </ScrollArea>
//               </TabsContent>

//               <TabsContent value="available" className="mt-4">
//                 <ScrollArea className="max-h-96">
//                   <div className="space-y-2 pr-1">
//                     {availableEmployees.length > 0 ? (
//                       availableEmployees.map(emp => (
//                         <div key={emp.employeeId} className="flex items-center gap-3 p-3 rounded-xl border border-border/30 bg-white hover:shadow-md transition-all">
//                           <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} className="w-9 h-9" />
//                           <div className="flex-1 min-w-0">
//                             <p className="font-semibold text-sm truncate">{emp.firstName} {emp.lastName}</p>
//                             <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
//                           </div>
//                           {canAdmin && (
//                             <Button size="sm" onClick={() => handleAssignEmployee(emp.employeeId)} disabled={processing}
//                               className="shrink-0 text-white border-0 rounded-lg" style={primaryBtnStyle}>
//                               <UserPlus className="w-3.5 h-3.5 mr-1" />Assign
//                             </Button>
//                           )}
//                         </div>
//                       ))
//                     ) : (
//                       <div className="text-center py-12 text-muted-foreground">
//                         <UserCheck className="w-10 h-10 mx-auto mb-3 opacity-30" />
//                         <p className="text-sm">All employees are already assigned.</p>
//                       </div>
//                     )}
//                   </div>
//                 </ScrollArea>
//               </TabsContent>
//             </Tabs>
//           </DialogContent>
//         </Dialog>

//         {/* ── Edit Dialog ─────────────────────────────────────────────────────── */}
//         {canAdmin && (
//           <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
//             <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto rounded-2xl">
//               <DialogHeader>
//                 <DialogTitle>Edit Branch — {selectedBranch?.branchName}</DialogTitle>
//               </DialogHeader>
//               <form onSubmit={handleEdit} className="space-y-4 pt-2">
//                 <BranchFormFields isEdit />
//                 <Button type="submit" disabled={processing} className="w-full text-white border-0 rounded-xl" style={primaryBtnStyle}>
//                   {processing ? "Saving…" : "Save Changes"}
//                 </Button>
//               </form>
//             </DialogContent>
//           </Dialog>
//         )}

//       </div>
//     </TooltipProvider>
//   );
// };

// export default Branches;


// src/pages/Branches.tsx
import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Building2, Users, MapPin, Plus, Eye, Trash2,
  X, Phone, Mail, Edit, CheckCircle2, XCircle, UserCheck,
  Search, Hash, RefreshCw, AlertTriangle, UserPlus, UserMinus,
  Briefcase, Calendar, CreditCard,
  Award, Star, Shield, Clock, FileText, User as UserIcon,
  Mail as MailIcon, Phone as PhoneIcon, MapPin as MapPinIcon,
  CalendarDays, DollarSign, BadgeCheck, ChevronDown,
} from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import branchService, {
  Branch, BranchWithDetails, EmployeeDTO,
} from "@/services/branchService";
import employeeService, { Employee } from "@/services/employeeService";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

// ─── Design tokens ────────────────────────────────────────────────────────────
const DARK_BLUE   = "#0f2d5e";
const MID_BLUE    = "#1a56a0";
const ACCENT_BLUE = "#2563eb";
const LIGHT_BLUE  = "#dbeafe";

// ─── All RITCO Branches ───────────────────────────────────────────────────────
const RITCO_BRANCHES_DATA = [
  { name: "Nyabugogo Bus Park", code: "KGL-001", province: "Kigali City" },
  { name: "Nyamirambo",         code: "KGL-002", province: "Kigali City" },
  { name: "Nyanza–Kicukiro",    code: "KGL-003", province: "Kigali City" },
  { name: "Musanze",            code: "NOR-001", province: "Northern Province" },
  { name: "Gicumbi",            code: "NOR-002", province: "Northern Province" },
  { name: "Base",               code: "NOR-003", province: "Northern Province" },
  { name: "Mukamira",           code: "NOR-004", province: "Northern Province" },
  { name: "Rubavu",             code: "WST-001", province: "Western Province" },
  { name: "Karongi",            code: "WST-002", province: "Western Province" },
  { name: "Ngororero",          code: "WST-003", province: "Western Province" },
  { name: "Rusizi",             code: "WST-004", province: "Western Province" },
  { name: "Nyamasheke",         code: "WST-005", province: "Western Province" },
  { name: "Muhanga",            code: "STH-001", province: "Southern Province" },
  { name: "Ruhango",            code: "STH-002", province: "Southern Province" },
  { name: "Nyanza",             code: "STH-003", province: "Southern Province" },
  { name: "Huye",               code: "STH-004", province: "Southern Province" },
  { name: "Nyamagabe",          code: "STH-005", province: "Southern Province" },
  { name: "Kamembe",            code: "STH-006", province: "Southern Province" },
  { name: "Rwamagana",          code: "EST-001", province: "Eastern Province" },
  { name: "Kayonza",            code: "EST-002", province: "Eastern Province" },
  { name: "Kagitumba",          code: "EST-003", province: "Eastern Province" },
  { name: "Nyagatare",          code: "EST-004", province: "Eastern Province" },
  { name: "Rusumo",             code: "EST-005", province: "Eastern Province" },
];

const PROVINCE_ICONS: Record<string, string> = {
  "Kigali City":       "🏙️",
  "Northern Province": "🌄",
  "Western Province":  "🌊",
  "Southern Province": "🌾",
  "Eastern Province":  "🌅",
};

const PROVINCE_ORDER = [
  "Kigali City",
  "Northern Province",
  "Western Province",
  "Southern Province",
  "Eastern Province",
];

const BRANCHES_BY_PROVINCE: Record<string, typeof RITCO_BRANCHES_DATA> = {};
RITCO_BRANCHES_DATA.forEach(branch => {
  if (!BRANCHES_BY_PROVINCE[branch.province]) BRANCHES_BY_PROVINCE[branch.province] = [];
  BRANCHES_BY_PROVINCE[branch.province].push(branch);
});

const getProvince   = (n: string) => RITCO_BRANCHES_DATA.find(b => b.name === n)?.province || "Other";
const getBranchCode = (n: string) => RITCO_BRANCHES_DATA.find(b => b.name === n)?.code || "";

// ─── Shared UI primitives ─────────────────────────────────────────────────────

const BranchCodeBadge = ({ code }: { code: string }) => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-mono font-bold tracking-wide"
    style={{ background: LIGHT_BLUE, color: MID_BLUE }}>
    <Hash className="w-2.5 h-2.5" />{code}
  </span>
);

const StatusBadge = ({ status = "Active" }: { status?: string }) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
    status === "Active"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : "bg-slate-100 text-slate-500 border-slate-200"
  }`}>
    {status === "Active"
      ? <CheckCircle2 className="w-3 h-3" />
      : <XCircle className="w-3 h-3" />}
    {status}
  </span>
);

const EmployeeAvatar = ({
  profilePicture, firstName, lastName, className = "w-8 h-8",
}: {
  profilePicture?: string | null;
  firstName?: string;
  lastName?: string;
  className?: string;
}) => {
  const src = profilePicture
    ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
    : null;
  return (
    <Avatar className={`${className} ring-2 ring-white shadow`}>
      {src && <AvatarImage src={src} className="object-cover" />}
      <AvatarFallback className="text-white text-xs font-bold"
        style={{ background: `linear-gradient(135deg, ${DARK_BLUE}, ${MID_BLUE})` }}>
        {firstName?.charAt(0) || ""}{lastName?.charAt(0) || ""}
      </AvatarFallback>
    </Avatar>
  );
};

// ─── Full Employee Record Card (for Details dialog) ──────────────────────────
const EmployeeRecordCard: React.FC<{ employee: Employee | EmployeeDTO }> = ({ employee }) => {
  const [expanded, setExpanded] = useState(false);
  const fullName = `${employee.firstName || ""} ${employee.lastName || ""}`.trim();

  return (
    <div className="rounded-xl border border-blue-100 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Top accent */}
      <div className="h-1" style={{ background: `linear-gradient(90deg, ${DARK_BLUE}, ${ACCENT_BLUE})` }} />

      <div className="p-4">
        {/* Header row */}
        <div className="flex items-start gap-3">
          <EmployeeAvatar
            profilePicture={employee.profilePicture}
            firstName={employee.firstName}
            lastName={employee.lastName}
            className="w-12 h-12 shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-bold text-gray-900 text-sm">{fullName}</span>
              {employee.status === "Active" && <BadgeCheck className="w-3.5 h-3.5 text-emerald-500" />}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {employee.jobTitle && (
                <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium">
                  <Briefcase className="w-2.5 h-2.5" />{employee.jobTitle}
                </span>
              )}
              {employee.department && (
                <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
                  <Users className="w-2.5 h-2.5" />{employee.department}
                </span>
              )}
              {employee.employmentType && (
                <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
                  <Clock className="w-2.5 h-2.5" />{employee.employmentType}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <StatusBadge status={employee.status} />
            <button
              onClick={() => setExpanded(e => !e)}
              className="text-[11px] text-blue-600 hover:underline flex items-center gap-0.5 font-medium"
            >
              {expanded ? "Less" : "More"} <ChevronDown className={`w-3 h-3 transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        {/* Always-visible quick info */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-3 text-xs text-gray-500">
          {employee.email && (
            <div className="flex items-center gap-1.5 col-span-2">
              <MailIcon className="w-3 h-3 text-gray-400 shrink-0" />
              <span className="truncate">{employee.email}</span>
            </div>
          )}
          {employee.phoneNumber1 && (
            <div className="flex items-center gap-1.5">
              <PhoneIcon className="w-3 h-3 text-gray-400 shrink-0" />
              <span>{employee.phoneNumber1}</span>
            </div>
          )}
          {employee.startDate && (
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3 h-3 text-gray-400 shrink-0" />
              <span>Since {new Date(employee.startDate).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        {/* Expanded section */}
        {expanded && (
          <>
            <Separator className="my-3" />
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-gray-600">
              {employee.gender && (
                <div><span className="text-gray-400 block">Gender</span><span className="font-semibold">{employee.gender}</span></div>
              )}
              {employee.dateOfBirth && (
                <div><span className="text-gray-400 block">Date of Birth</span><span className="font-semibold">{new Date(employee.dateOfBirth).toLocaleDateString()}</span></div>
              )}
              {employee.nationalId && (
                <div><span className="text-gray-400 block">National ID</span><span className="font-semibold">{employee.nationalId}</span></div>
              )}
              {employee.employeeCode && (
                <div><span className="text-gray-400 block">Employee Code</span><span className="font-semibold">{employee.employeeCode}</span></div>
              )}
              {(employee as Employee).cityOfResidence && (
                <div><span className="text-gray-400 block">City</span><span className="font-semibold">{(employee as Employee).cityOfResidence}</span></div>
              )}
              {(employee as Employee).residentialAddress && (
                <div className="col-span-2"><span className="text-gray-400 block">Address</span><span className="font-semibold">{(employee as Employee).residentialAddress}</span></div>
              )}
              {employee.basicSalary !== undefined && employee.basicSalary > 0 && (
                <div className="col-span-2 mt-1 p-2 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center gap-2">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">RWF {employee.basicSalary.toLocaleString()}</span>
                  {(employee as Employee).allowances && (employee as Employee).allowances! > 0 && (
                    <span className="text-emerald-500 text-[11px]">+ RWF {(employee as Employee).allowances!.toLocaleString()} allowances</span>
                  )}
                </div>
              )}
            </div>

            {(employee.nextOfKinName || employee.nextOfKinPhone) && (
              <>
                <Separator className="my-3" />
                <div className="rounded-lg bg-amber-50 border border-amber-100 p-3">
                  <p className="text-[11px] font-bold text-amber-700 flex items-center gap-1 mb-2">
                    <Shield className="w-3 h-3" /> Emergency Contact
                  </p>
                  <div className="grid grid-cols-2 gap-1 text-xs text-gray-600">
                    {employee.nextOfKinName && <span>👤 {employee.nextOfKinName}</span>}
                    {employee.nextOfKinRelationship && <span>📌 {employee.nextOfKinRelationship}</span>}
                    {employee.nextOfKinPhone && <span className="col-span-2">📞 {employee.nextOfKinPhone}</span>}
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

// ─── Manager Picker ───────────────────────────────────────────────────────────
const ManagerPicker: React.FC<{
  employees: Employee[]; selectedId: string; selectedName: string;
  onSelect: (id: string, name: string) => void;
}> = ({ employees, selectedId, selectedName, onSelect }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const filtered = employees.filter(emp =>
    `${emp.firstName} ${emp.lastName} ${emp.jobTitle ?? ""} ${emp.department ?? ""}`.toLowerCase().includes(query.toLowerCase())
  );
  const selected = selectedId ? employees.find(e => String(e.employeeId) === selectedId) : null;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" className="w-full flex items-center gap-3 px-3 py-2 rounded-xl border border-input bg-background text-sm hover:bg-muted/50 transition-all text-left shadow-sm">
          {selected ? (
            <>
              <EmployeeAvatar profilePicture={selected.profilePicture} firstName={selected.firstName} lastName={selected.lastName} className="w-7 h-7 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{selected.firstName} {selected.lastName}</p>
                {selected.jobTitle && <p className="text-xs text-muted-foreground truncate">{selected.jobTitle}</p>}
              </div>
              <span role="button" onClick={e => { e.stopPropagation(); onSelect("", ""); }} className="ml-auto text-muted-foreground hover:text-foreground"><X className="w-3.5 h-3.5" /></span>
            </>
          ) : (
            <><UserCheck className="w-4 h-4 text-muted-foreground shrink-0" /><span className="text-muted-foreground">{selectedName || "Select from existing employees…"}</span></>
          )}
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden rounded-2xl">
        <DialogHeader className="px-4 pt-4 pb-3 border-b" style={{ background: `linear-gradient(135deg, ${DARK_BLUE}10, white)` }}>
          <DialogTitle className="text-sm font-semibold flex items-center gap-2">
            <UserCheck className="w-4 h-4" style={{ color: MID_BLUE }} /> Select Branch Manager
          </DialogTitle>
        </DialogHeader>
        <div className="px-3 py-2 border-b">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input autoFocus placeholder="Search employees…" value={query} onChange={e => setQuery(e.target.value)} className="pl-8 h-8 text-sm rounded-lg" />
          </div>
        </div>
        <ScrollArea className="max-h-72">
          <div className="py-1">
            {filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">No employees found.</p>
            ) : filtered.map(emp => (
              <button key={emp.employeeId} type="button"
                onClick={() => { onSelect(String(emp.employeeId), `${emp.firstName} ${emp.lastName}`); setOpen(false); setQuery(""); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted/60 transition-colors ${String(emp.employeeId) === selectedId ? "bg-blue-50" : ""}`}>
                <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} className="w-8 h-8 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{emp.firstName} {emp.lastName}</p>
                  <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
                </div>
                {String(emp.employeeId) === selectedId && <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: MID_BLUE }} />}
              </button>
            ))}
          </div>
        </ScrollArea>
        <div className="px-4 py-2.5 border-t bg-muted/30">
          <p className="text-xs text-muted-foreground flex items-center gap-1.5"><MailIcon className="w-3 h-3" />A notification email will be sent to the selected manager.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const emptyForm = {
  branchName: "", location: "", manager: "", managerId: "",
  phone: "", email: "", status: "Active", reportsOrNotes: "",
};

// ─── Main Component ───────────────────────────────────────────────────────────
const Branches = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [branches, setBranches]         = useState<Branch[]>([]);
  const [employees, setEmployees]       = useState<Employee[]>([]);
  const [loading, setLoading]           = useState(true);
  const [searchTerm, setSearchTerm]     = useState("");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showEditDialog, setShowEditDialog]     = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showEmpDialog, setShowEmpDialog]         = useState(false);
  const [selectedBranch, setSelectedBranch]       = useState<BranchWithDetails | null>(null);
  const [branchEmployees, setBranchEmployees]     = useState<Employee[]>([]);
  const [availableEmployees, setAvailableEmployees] = useState<EmployeeDTO[]>([]);
  const [processing, setProcessing]     = useState(false);
  const [formData, setFormData]         = useState({ ...emptyForm });
  const canAdmin = user?.role === "admin";

  // ─── Fetch ──────────────────────────────────────────────────────────────────
  const fetchBranchesData = useCallback(async () => {
    try {
      setLoading(true);
      let branchData: Branch[] = [];
      let empData: Employee[] = [];

      try { branchData = await branchService.getAllBranches(); } catch { branchData = []; }
      try { empData = await employeeService.getAllEmployees(); } catch { empData = []; }

      // Count employees per branch from the employee list (single source of truth)
      const countByBranch = empData.reduce((acc, emp) => {
        if (emp.branchId != null) acc[emp.branchId] = (acc[emp.branchId] || 0) + 1;
        return acc;
      }, {} as Record<number, number>);

      // If a branch exists in the employee list but not in branchData, synthesize it
      const branchIdsFromApi = new Set(branchData.map(b => b.branchId));
      const extraBranchIds = Object.keys(countByBranch)
        .map(Number)
        .filter(id => !branchIdsFromApi.has(id));

      const extraBranches: Branch[] = extraBranchIds.map(id => {
        // Try to find name from RITCO list via employee data (use branchId as fallback name)
        const matchedEmp = empData.find(e => e.branchId === id);
        const name = (matchedEmp as any)?.branchName || `Branch #${id}`;
        const ritco = RITCO_BRANCHES_DATA.find(r => r.name === name);
        return {
          branchId: id,
          branchName: name,
          branchCode: ritco?.code || "",
          location: ritco?.province || "",
          status: "Active",
        };
      });

      const allBranches = [...branchData, ...extraBranches];

      // Attach the recomputed employee count to every branch
      setBranches(
        allBranches.map(b => ({
          ...b,
          totalEmployees: countByBranch[b.branchId ?? -1] || 0,
        }))
      );
      setEmployees(empData);
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to load data", variant: "destructive" });
    } finally { setLoading(false); }
  }, [toast]);

  useEffect(() => { fetchBranchesData(); }, [fetchBranchesData]);

  const handleManagerSelect = (managerId: string, managerName: string) => {
    setFormData(f => ({ ...f, managerId, manager: managerName }));
  };

  // ─── CRUD ────────────────────────────────────────────────────────────────────
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.branchName) { toast({ title: "Required", description: "Select a branch name", variant: "destructive" }); return; }
    if (employees.length === 0) { toast({ title: "Cannot Create Branch", description: "Add employees first.", variant: "destructive" }); return; }
    try {
      setProcessing(true);
      const newBranch = await branchService.createBranch({
        branchName: formData.branchName, branchCode: getBranchCode(formData.branchName),
        location: formData.location, manager: formData.manager,
        phone: formData.phone, email: formData.email,
        status: formData.status, reportsOrNotes: formData.reportsOrNotes,
      });
      toast({ title: "Branch Created", description: `${formData.branchName} added successfully.` });
      setFormData({ ...emptyForm });
      setShowCreateDialog(false);
      await fetchBranchesData();
      if (newBranch.branchId) {
        const details = await branchService.getBranchDetails(newBranch.branchId);
        setSelectedBranch(details);
        const empList = await branchService.getAvailableEmployees();
        setAvailableEmployees(empList);
        setShowEmpDialog(true);
      }
    } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
    finally { setProcessing(false); }
  };

  const openEdit = (branch: Branch) => {
    setFormData({ branchName: branch.branchName || "", location: branch.location || "", manager: branch.manager || "", managerId: "", phone: branch.phone || "", email: branch.email || "", status: branch.status || "Active", reportsOrNotes: (branch as any).reportsOrNotes || "" });
    setSelectedBranch(branch as BranchWithDetails);
    setShowEditDialog(true);
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBranch?.branchId) return;
    try {
      setProcessing(true);
      await branchService.updateBranch(selectedBranch.branchId, {
        branchName: formData.branchName, branchCode: getBranchCode(formData.branchName) || selectedBranch.branchCode,
        location: formData.location, manager: formData.manager,
        phone: formData.phone, email: formData.email,
        status: formData.status, reportsOrNotes: formData.reportsOrNotes,
      });
      toast({ title: "Branch updated" });
      setShowEditDialog(false);
      await fetchBranchesData();
    } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
    finally { setProcessing(false); }
  };

  const handleDelete = async (branchId: number | undefined, name: string) => {
    if (!branchId) return;
    const branch = branches.find(b => b.branchId === branchId);
    if (branch && (branch.totalEmployees || 0) > 0) {
      toast({ title: "Cannot Delete", description: `Reassign the ${branch.totalEmployees} employee(s) first.`, variant: "destructive" }); return;
    }
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      setProcessing(true);
      await branchService.deleteBranch(branchId);
      toast({ title: "Deleted", description: `${name} removed.` });
      await fetchBranchesData();
    } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
    finally { setProcessing(false); }
  };

  // ─── View Details — loads ALL employee full records for this branch ──────────
  const handleViewDetails = async (branch: Branch) => {
    if (!branch.branchId) return;
    try {
      const details = await branchService.getBranchDetails(branch.branchId);
      // Get full employee records from the full employee list, matched by branchId
      const allEmployees = await employeeService.getAllEmployees();
      const matched = allEmployees.filter(emp => emp.branchId === branch.branchId);
      setSelectedBranch(details);
      setBranchEmployees(matched);
      setShowDetailsDialog(true);
    } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
  };

  const openManageEmployees = async (branch: Branch) => {
    if (!branch.branchId) return;
    try {
      const [empList, details] = await Promise.all([
        branchService.getAvailableEmployees(),
        branchService.getBranchDetails(branch.branchId),
      ]);
      setAvailableEmployees(empList);
      setSelectedBranch(details);
      setShowEmpDialog(true);
    } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
  };

  const handleAssignEmployee = async (employeeId: number | undefined) => {
    if (!selectedBranch?.branchId || !employeeId) return;
    try {
      setProcessing(true);
      await branchService.assignEmployeeToBranch(selectedBranch.branchId, employeeId);
      const updated = await branchService.getBranchDetails(selectedBranch.branchId);
      setSelectedBranch(updated);
      setAvailableEmployees(prev => prev.filter(e => e.employeeId !== employeeId));
      await fetchBranchesData();
      toast({ title: "Employee assigned" });
    } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
    finally { setProcessing(false); }
  };

  const handleUnassignEmployee = async (employeeId: number | undefined) => {
    if (!selectedBranch?.branchId || !employeeId) return;
    try {
      setProcessing(true);
      await branchService.unassignEmployeeFromBranch(selectedBranch.branchId, employeeId);
      const [updated, empList] = await Promise.all([
        branchService.getBranchDetails(selectedBranch.branchId),
        branchService.getAvailableEmployees(),
      ]);
      setSelectedBranch(updated);
      setAvailableEmployees(empList);
      await fetchBranchesData();
      toast({ title: "Employee removed from branch" });
    } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
    finally { setProcessing(false); }
  };

  // ─── Derived ─────────────────────────────────────────────────────────────────
  const emptyBranches = branches.filter(b => (b.totalEmployees || 0) === 0);
  // Only branches WITH employees are shown in the main grid
  const filtered = branches.filter(b =>
    (b.totalEmployees || 0) > 0 && (
      b.branchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (b.branchCode || "").toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // ─── Form helpers ─────────────────────────────────────────────────────────────
  const BranchNameSelect = ({ isEdit = false }: { isEdit?: boolean }) =>
    isEdit ? (
      <Input value={formData.branchName} onChange={e => setFormData(f => ({ ...f, branchName: e.target.value }))} className="rounded-xl" />
    ) : (
      <Select value={formData.branchName} onValueChange={n => setFormData(f => ({ ...f, branchName: n, location: getProvince(n) }))}>
        <SelectTrigger className="rounded-xl"><SelectValue placeholder="Choose a branch…" /></SelectTrigger>
        <SelectContent className="max-h-72">
          {PROVINCE_ORDER.map(province => {
            const list = BRANCHES_BY_PROVINCE[province];
            if (!list?.length) return null;
            return (
              <React.Fragment key={province}>
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/60 flex items-center gap-1.5 sticky top-0 z-10">
                  <span>{PROVINCE_ICONS[province]}</span><span>{province}</span>
                </div>
                {list.map(branch => (
                  <SelectItem key={branch.name} value={branch.name} className="pl-6">
                    <span className="flex items-center gap-2">{branch.name}<BranchCodeBadge code={branch.code} /></span>
                  </SelectItem>
                ))}
              </React.Fragment>
            );
          })}
        </SelectContent>
      </Select>
    );

  const BranchFormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
    <div className="space-y-4">
      <div className="space-y-1.5"><Label>{isEdit ? "Branch Name" : "Select RITCO Branch *"}</Label><BranchNameSelect isEdit={isEdit} /></div>
      {formData.branchName && (
        <div className="space-y-1.5">
          <Label>Branch Code</Label>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-input bg-muted/40">
            <Hash className="w-4 h-4 shrink-0" style={{ color: MID_BLUE }} />
            <BranchCodeBadge code={getBranchCode(formData.branchName)} />
            <span className="text-xs text-muted-foreground ml-1">(auto-assigned)</span>
          </div>
        </div>
      )}
      <div className="space-y-1.5">
        <Label>Province / Location</Label>
        <Input value={formData.location} readOnly={!isEdit} onChange={e => setFormData(f => ({ ...f, location: e.target.value }))} className={`rounded-xl ${!isEdit ? "bg-muted text-muted-foreground" : ""}`} placeholder="Province" />
      </div>
      <div className="space-y-1.5">
        <Label className="flex items-center gap-1.5"><UserCheck className="w-4 h-4 text-primary" />Branch Manager</Label>
        <ManagerPicker employees={employees} selectedId={formData.managerId} selectedName={formData.manager} onSelect={handleManagerSelect} />
        <p className="text-xs text-muted-foreground">A notification email will be sent on save.</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5"><Label>Phone</Label><Input placeholder="+250…" value={formData.phone} onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))} className="rounded-xl" /></div>
        <div className="space-y-1.5"><Label>Email</Label><Input type="email" placeholder="branch@ritco.rw" value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} className="rounded-xl" /></div>
      </div>
      <div className="space-y-1.5">
        <Label>Status</Label>
        <Select value={formData.status} onValueChange={val => setFormData(f => ({ ...f, status: val }))}>
          <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="Active">Active</SelectItem><SelectItem value="Inactive">Inactive</SelectItem></SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5"><Label>Notes / Reports</Label><Textarea placeholder="Any additional notes…" rows={2} value={formData.reportsOrNotes} onChange={e => setFormData(f => ({ ...f, reportsOrNotes: e.target.value }))} className="rounded-xl" /></div>
      {!isEdit && employees.length === 0 && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <p className="text-xs text-amber-700">No employees exist. Please add employees first.</p>
        </div>
      )}
    </div>
  );

  if (loading) return (
    <div className="flex items-center justify-center h-96">
      <div className="text-center space-y-3">
        <div className="w-10 h-10 border-4 border-t-transparent rounded-full animate-spin mx-auto" style={{ borderColor: `${MID_BLUE} transparent transparent transparent` }} />
        <p className="text-muted-foreground text-sm">Loading branches…</p>
      </div>
    </div>
  );

  const primaryBtnStyle = { background: `linear-gradient(135deg, ${DARK_BLUE}, ${MID_BLUE})` };

  return (
    <TooltipProvider>
      <div className="space-y-6 p-1">

        {/* ── Header ─────────────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-black flex items-center gap-2.5 text-gray-900">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md" style={primaryBtnStyle}>
                <Building2 className="w-5 h-5 text-white" />
              </div>
              Branches
            </h1>
            <p className="text-muted-foreground mt-1 text-sm">
              RITCO branches with active employees · {filtered.length} shown
            </p>
          </div>
          <div className="flex gap-2">
            {canAdmin && (
              <Button variant="outline" size="sm" onClick={fetchBranchesData} disabled={loading} className="rounded-xl">
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />Refresh
              </Button>
            )}
            {canAdmin && (
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button
                    className="rounded-xl text-white border-0 shadow-lg"
                    style={primaryBtnStyle}
                    disabled={employees.length === 0}
                  >
                    <Plus className="w-4 h-4 mr-2" />Add Branch
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto rounded-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Branch</DialogTitle>
                    <DialogDescription>Branches can only be created when employees exist.</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreate} className="space-y-4 pt-2">
                    <BranchFormFields />
                    <Button type="submit" disabled={processing || !formData.branchName || employees.length === 0}
                      className="w-full text-white border-0 rounded-xl" style={primaryBtnStyle}>
                      {processing ? "Creating…" : "Create Branch"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* ── Empty-branch warning ───────────────────────────────────────────── */}
        {emptyBranches.length > 0 && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 shadow-sm">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-amber-800">Branches Without Employees ({emptyBranches.length})</p>
              <p className="text-xs text-amber-700">
                {emptyBranches.map(b => b.branchName).join(", ")} — not shown until employees are assigned.
              </p>
            </div>
          </div>
        )}

        {/* ── Search ────────────────────────────────────────────────────────── */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, location, manager, or code…"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-9 rounded-xl"
            />
          </div>
          {searchTerm && (
            <Button variant="outline" onClick={() => setSearchTerm("")} className="px-3 rounded-xl">
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* ── Branch Cards ──────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.length > 0 ? filtered.map(branch => (
            <Card key={branch.branchId}
              className="border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group bg-white rounded-2xl">
              {/* Dark blue top bar */}
              <div className="h-2 w-full" style={primaryBtnStyle} />

              <CardHeader className="pb-3 pt-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <CardTitle className="text-base font-black text-gray-900 group-hover:transition-colors" style={{ transition: "color .2s" }}
                        onMouseEnter={e => (e.currentTarget.style.color = MID_BLUE)}
                        onMouseLeave={e => (e.currentTarget.style.color = "")}>
                        {branch.branchName}
                      </CardTitle>
                      <BranchCodeBadge code={branch.branchCode || getBranchCode(branch.branchName || "")} />
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      {branch.location || "Location not set"}
                    </div>
                    {branch.manager && (
                      <div className="flex items-center gap-2 mt-1.5 p-1.5 bg-blue-50 rounded-lg -ml-1">
                        {(() => {
                          const mgr = employees.find(e => `${e.firstName} ${e.lastName}` === branch.manager);
                          return mgr
                            ? <EmployeeAvatar profilePicture={mgr.profilePicture} firstName={mgr.firstName} lastName={mgr.lastName} className="w-5 h-5" />
                            : null;
                        })()}
                        <p className="text-xs text-muted-foreground">
                          Manager: <span className="font-semibold text-gray-800">{branch.manager}</span>
                        </p>
                      </div>
                    )}
                  </div>
                  <StatusBadge status={branch.status} />
                </div>
              </CardHeader>

              <CardContent>
                {/* Employee count */}
                <div className="p-3 rounded-xl border mb-4"
                  style={{ background: `${DARK_BLUE}08`, borderColor: `${MID_BLUE}30` }}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" style={{ color: MID_BLUE }} />
                      <span className="text-xs font-medium text-muted-foreground">Employees</span>
                    </div>
                    <span className="text-2xl font-black" style={{ color: DARK_BLUE }}>
                      {branch.totalEmployees || 0}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-blue-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${Math.min(100, ((branch.totalEmployees || 0) / 20) * 100)}%`,
                        background: `linear-gradient(90deg, ${DARK_BLUE}, ${ACCENT_BLUE})`,
                      }}
                    />
                  </div>
                </div>

                {branch.phone && (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                    <Phone className="w-3 h-3" />{branch.phone}
                  </div>
                )}
                {branch.email && (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                    <Mail className="w-3 h-3" />{branch.email}
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex gap-2 mt-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="sm" className="flex-1 rounded-xl transition-all hover:text-white border-blue-200 hover:border-0"
                        style={{ "--hover-bg": MID_BLUE } as any}
                        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = MID_BLUE; (e.currentTarget as HTMLButtonElement).style.color = "white"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = ""; (e.currentTarget as HTMLButtonElement).style.color = ""; }}
                        onClick={() => handleViewDetails(branch)}>
                        <Eye className="w-4 h-4 mr-1" />Details
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>View all employee records</TooltipContent>
                  </Tooltip>

                  {canAdmin && (
                    <>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="sm" className="rounded-xl hover:bg-teal-50 hover:border-teal-200" onClick={() => openManageEmployees(branch)}>
                            <Users className="w-4 h-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Manage employees</TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="sm" className="rounded-xl hover:bg-amber-50 hover:border-amber-200" onClick={() => openEdit(branch)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Edit branch</TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="sm" className="rounded-xl hover:bg-red-50 hover:border-red-200 hover:text-red-600"
                            disabled={processing || (branch.totalEmployees || 0) > 0}
                            onClick={() => handleDelete(branch.branchId, branch.branchName || "")}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          {(branch.totalEmployees || 0) > 0 ? "Cannot delete — has employees" : "Delete branch"}
                        </TooltipContent>
                      </Tooltip>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          )) : (
            <div className="col-span-full text-center py-16">
              <Building2 className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="text-muted-foreground font-medium">
                {searchTerm ? "No branches match your search" : "No branches with employees found"}
              </p>
              {!searchTerm && canAdmin && employees.length > 0 && (
                <Button onClick={() => setShowCreateDialog(true)} className="mt-4 text-white border-0 rounded-xl" style={primaryBtnStyle}>
                  <Plus className="w-4 h-4 mr-2" />Create First Branch
                </Button>
              )}
              {!searchTerm && employees.length === 0 && (
                <p className="text-sm text-muted-foreground mt-2">Add employees first before creating branches.</p>
              )}
            </div>
          )}
        </div>

        {/* ══════════════════════════════════════════════════════════════════════
            Details Dialog — shows ALL full employee records for this branch
        ══════════════════════════════════════════════════════════════════════ */}
        <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
          <DialogContent className="max-w-3xl max-h-[88vh] overflow-hidden flex flex-col rounded-2xl p-0">

            {/* Dialog header with dark blue gradient */}
            <div className="px-6 pt-5 pb-4 text-white" style={primaryBtnStyle}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Building2 className="w-5 h-5 opacity-80" />
                    <h2 className="text-xl font-black">{selectedBranch?.branchName}</h2>
                    {selectedBranch?.branchCode && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/20 text-white text-xs font-mono font-bold">
                        <Hash className="w-2.5 h-2.5" />{selectedBranch.branchCode}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 mt-1 text-blue-100 text-sm">
                    <MapPinIcon className="w-3.5 h-3.5" />
                    {selectedBranch?.location || "Location not set"}
                  </div>
                </div>
                <button onClick={() => setShowDetailsDialog(false)}
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors shrink-0">
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <p className="text-2xl font-black text-white">{branchEmployees.length}</p>
                  <p className="text-xs text-blue-200 mt-0.5">Employees</p>
                </div>
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <p className="text-2xl font-black text-white">
                    {branchEmployees.filter(e => e.status === "Active").length}
                  </p>
                  <p className="text-xs text-blue-200 mt-0.5">Active</p>
                </div>
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <StatusBadge status={selectedBranch?.status} />
                  <p className="text-xs text-blue-200 mt-1">Branch Status</p>
                </div>
              </div>
            </div>

            <ScrollArea className="flex-1 px-6 py-5">
              {selectedBranch && (
                <div className="space-y-6">

                  {/* Branch contact info */}
                  {(selectedBranch.phone || selectedBranch.email) && (
                    <div className="flex flex-wrap gap-3">
                      {selectedBranch.phone && (
                        <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
                          <Phone className="w-3.5 h-3.5 text-gray-400" />{selectedBranch.phone}
                        </div>
                      )}
                      {selectedBranch.email && (
                        <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
                          <Mail className="w-3.5 h-3.5 text-gray-400" />{selectedBranch.email}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Manager section */}
                  {selectedBranch.manager && (
                    <div className="p-4 rounded-xl border border-amber-100 bg-amber-50">
                      <p className="text-xs font-bold text-amber-700 mb-2 flex items-center gap-1">
                        <Star className="w-3 h-3" /> Branch Manager
                      </p>
                      <div className="flex items-center gap-3">
                        {(() => {
                          const mgr = employees.find(e => `${e.firstName} ${e.lastName}` === selectedBranch.manager);
                          return mgr
                            ? <EmployeeAvatar profilePicture={mgr.profilePicture} firstName={mgr.firstName} lastName={mgr.lastName} className="w-10 h-10" />
                            : <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={primaryBtnStyle}>{selectedBranch.manager.charAt(0)}</div>;
                        })()}
                        <div>
                          <p className="font-bold text-gray-900">{selectedBranch.manager}</p>
                          <p className="text-xs text-muted-foreground">Responsible for branch operations</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── Full Employee Records ───────────────────────────────── */}
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-4">
                      <Users className="w-4 h-4" style={{ color: MID_BLUE }} />
                      Employee Records
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-white text-[10px] font-bold" style={primaryBtnStyle}>
                        {branchEmployees.length}
                      </span>
                    </h3>

                    {branchEmployees.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {branchEmployees.map(emp => (
                          <EmployeeRecordCard key={emp.employeeId} employee={emp} />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 rounded-xl bg-gray-50 border border-dashed border-gray-200">
                        <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
                        <p className="text-sm text-muted-foreground">No employees assigned to this branch yet</p>
                        {canAdmin && (
                          <Button variant="outline" size="sm" className="mt-3 rounded-xl"
                            onClick={() => { setShowDetailsDialog(false); if (selectedBranch) openManageEmployees(selectedBranch as Branch); }}>
                            <UserPlus className="w-4 h-4 mr-1" />Assign Employees
                          </Button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Notes */}
                  {(selectedBranch as any).reportsOrNotes && (
                    <div className="p-4 rounded-xl bg-muted/40 border border-border/30">
                      <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1">
                        <FileText className="w-3 h-3" /> Notes & Reports
                      </p>
                      <p className="text-sm leading-relaxed">{(selectedBranch as any).reportsOrNotes}</p>
                    </div>
                  )}
                </div>
              )}
            </ScrollArea>

            <div className="px-6 py-4 border-t bg-gray-50/80 flex gap-2">
              {canAdmin && selectedBranch && (
                <Button variant="outline" size="sm" className="rounded-xl"
                  onClick={() => { setShowDetailsDialog(false); openManageEmployees(selectedBranch as Branch); }}>
                  <Users className="w-4 h-4 mr-1.5" />Manage Employees
                </Button>
              )}
              <Button className="flex-1 text-white border-0 rounded-xl" style={primaryBtnStyle}
                onClick={() => setShowDetailsDialog(false)}>
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* ── Manage Employees Dialog ─────────────────────────────────────────── */}
        <Dialog open={showEmpDialog} onOpenChange={setShowEmpDialog}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" style={{ color: MID_BLUE }} />
                Manage Employees — {selectedBranch?.branchName}
              </DialogTitle>
              <DialogDescription>Assign or remove employees from this branch.</DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="assigned" className="mt-2">
              <TabsList className="w-full rounded-xl bg-muted/50 p-1">
                <TabsTrigger value="assigned" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  Assigned <Badge variant="secondary" className="ml-2 rounded-full">{(selectedBranch as any)?.employees?.length ?? 0}</Badge>
                </TabsTrigger>
                <TabsTrigger value="available" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  Available <Badge variant="secondary" className="ml-2 rounded-full">{availableEmployees.length}</Badge>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="assigned" className="mt-4">
                <ScrollArea className="max-h-96">
                  <div className="space-y-2 pr-1">
                    {((selectedBranch as any)?.employees?.length ?? 0) > 0 ? (
                      (selectedBranch as any).employees.map((emp: EmployeeDTO) => (
                        <div key={emp.employeeId} className="flex items-center gap-3 p-3 rounded-xl border border-border/30 bg-white hover:shadow-md transition-all">
                          <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} className="w-9 h-9" />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm truncate">{emp.firstName} {emp.lastName}</p>
                            <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
                          </div>
                          {canAdmin && (
                            <Button variant="outline" size="sm" onClick={() => handleUnassignEmployee(emp.employeeId)} disabled={processing}
                              className="shrink-0 text-red-500 hover:bg-red-50 hover:border-red-200 rounded-lg">
                              <UserMinus className="w-3.5 h-3.5 mr-1" />Remove
                            </Button>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12 text-muted-foreground">
                        <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
                        <p className="text-sm">No employees assigned to this branch yet.</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="available" className="mt-4">
                <ScrollArea className="max-h-96">
                  <div className="space-y-2 pr-1">
                    {availableEmployees.length > 0 ? (
                      availableEmployees.map(emp => (
                        <div key={emp.employeeId} className="flex items-center gap-3 p-3 rounded-xl border border-border/30 bg-white hover:shadow-md transition-all">
                          <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} className="w-9 h-9" />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm truncate">{emp.firstName} {emp.lastName}</p>
                            <p className="text-xs text-muted-foreground truncate">{[emp.jobTitle, emp.department].filter(Boolean).join(" · ")}</p>
                          </div>
                          {canAdmin && (
                            <Button size="sm" onClick={() => handleAssignEmployee(emp.employeeId)} disabled={processing}
                              className="shrink-0 text-white border-0 rounded-lg" style={primaryBtnStyle}>
                              <UserPlus className="w-3.5 h-3.5 mr-1" />Assign
                            </Button>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12 text-muted-foreground">
                        <UserCheck className="w-10 h-10 mx-auto mb-3 opacity-30" />
                        <p className="text-sm">All employees are already assigned.</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>

        {/* ── Edit Dialog ─────────────────────────────────────────────────────── */}
        {canAdmin && (
          <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto rounded-2xl">
              <DialogHeader>
                <DialogTitle>Edit Branch — {selectedBranch?.branchName}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleEdit} className="space-y-4 pt-2">
                <BranchFormFields isEdit />
                <Button type="submit" disabled={processing} className="w-full text-white border-0 rounded-xl" style={primaryBtnStyle}>
                  {processing ? "Saving…" : "Save Changes"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        )}

      </div>
    </TooltipProvider>
  );
};

export default Branches;