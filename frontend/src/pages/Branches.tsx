// src/pages/Branches.tsx
import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Building2, Users, Car, MapPin, Plus, Eye, Trash2,
  X, Phone, Mail, Edit, CheckCircle2, XCircle, UserCheck,
  Search, Hash,
} from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import branchService, {
  Branch, BranchWithDetails, EmployeeDTO, VehicleDTO,
} from "@/services/branchService";
import employeeService, { Employee } from "@/services/employeeService";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

// ─── Branch Data ──────────────────────────────────────────────────────────────
const RITCO_BRANCHES = [
  "Nyabugogo Bus Park", "Nyamirambo", "Nyanza–Kicukiro",
  "Musanze", "Gicumbi", "Base", "Mukamira",
  "Rubavu", "Karongi", "Ngororero", "Rusizi", "Nyamasheke",
  "Muhanga", "Ruhango", "Nyanza", "Huye", "Nyamagabe", "Kamembe",
  "Rwamagana", "Kayonza", "Kagitumba", "Nyagatare", "Rusumo",
];

const PROVINCE_LOCATIONS: Record<string, string> = {
  "Nyabugogo Bus Park": "Kigali City",
  "Nyamirambo":        "Kigali City",
  "Nyanza–Kicukiro":   "Kigali City",
  "Musanze":           "Northern Province",
  "Gicumbi":           "Northern Province",
  "Base":              "Northern Province",
  "Mukamira":          "Northern Province",
  "Rubavu":            "Western Province",
  "Karongi":           "Western Province",
  "Ngororero":         "Western Province",
  "Rusizi":            "Western Province",
  "Nyamasheke":        "Western Province",
  "Muhanga":           "Southern Province",
  "Ruhango":           "Southern Province",
  "Nyanza":            "Southern Province",
  "Huye":              "Southern Province",
  "Nyamagabe":         "Southern Province",
  "Kamembe":           "Southern Province",
  "Rwamagana":         "Eastern Province",
  "Kayonza":           "Eastern Province",
  "Kagitumba":         "Eastern Province",
  "Nyagatare":         "Eastern Province",
  "Rusumo":            "Eastern Province",
};

const PROVINCE_ORDER = [
  "Kigali City",
  "Northern Province",
  "Western Province",
  "Southern Province",
  "Eastern Province",
];

const BRANCHES_BY_PROVINCE: Record<string, string[]> = RITCO_BRANCHES.reduce<Record<string, string[]>>(
  (acc, name) => {
    const province = PROVINCE_LOCATIONS[name] || "Other";
    if (!acc[province]) acc[province] = [];
    acc[province].push(name);
    return acc;
  },
  {}
);

const PROVINCE_ICONS: Record<string, string> = {
  "Kigali City":       "🏙️",
  "Northern Province": "🌄",
  "Western Province":  "🌊",
  "Southern Province": "🌾",
  "Eastern Province":  "🌅",
};

// ─── Branch Codes ─────────────────────────────────────────────────────────────
const BRANCH_CODES: Record<string, string> = {
  "Nyabugogo Bus Park": "KGL-001",
  "Nyamirambo":         "KGL-002",
  "Nyanza–Kicukiro":    "KGL-003",
  "Musanze":            "NOR-001",
  "Gicumbi":            "NOR-002",
  "Base":               "NOR-003",
  "Mukamira":           "NOR-004",
  "Rubavu":             "WST-001",
  "Karongi":            "WST-002",
  "Ngororero":          "WST-003",
  "Rusizi":             "WST-004",
  "Nyamasheke":         "WST-005",
  "Muhanga":            "STH-001",
  "Ruhango":            "STH-002",
  "Nyanza":             "STH-003",
  "Huye":               "STH-004",
  "Nyamagabe":          "STH-005",
  "Kamembe":            "STH-006",
  "Rwamagana":          "EST-001",
  "Kayonza":            "EST-002",
  "Kagitumba":          "EST-003",
  "Nyagatare":          "EST-004",
  "Rusumo":             "EST-005",
};

// Helper to resolve a branch code from the branch object or fallback map
const resolveBranchCode = (branch: Branch): string =>
  branch.branchCode ?? BRANCH_CODES[branch.branchName ?? ""] ?? "—";

// ─── Default Form ─────────────────────────────────────────────────────────────
const emptyForm = {
  branchName: "", location: "", manager: "", managerId: "",
  phone: "", email: "", status: "Active", reportsOrNotes: "",
};

// ─── Status Badge ─────────────────────────────────────────────────────────────
const StatusBadge = ({ status = "Active" }: { status?: string }) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
    status === "Active"
      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
      : "bg-slate-100 text-slate-600"
  }`}>
    {status === "Active" ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
    {status}
  </span>
);

// ─── Branch Code Badge ────────────────────────────────────────────────────────
const BranchCodeBadge = ({ code }: { code: string }) => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 text-xs font-mono font-semibold tracking-wide">
    <Hash className="w-2.5 h-2.5" />
    {code}
  </span>
);

// ─── Employee Avatar ──────────────────────────────────────────────────────────
const EmployeeAvatar = ({
  profilePicture, firstName, lastName,
  className = "w-8 h-8",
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
    <Avatar className={className}>
      {src && <AvatarImage src={src} className="object-cover" />}
      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-violet-500 text-white text-xs font-semibold">
        {firstName?.charAt(0)}{lastName?.charAt(0)}
      </AvatarFallback>
    </Avatar>
  );
};

// ─── Manager Picker Dialog ────────────────────────────────────────────────────
interface ManagerPickerProps {
  employees: Employee[];
  selectedId: string;
  selectedName: string;
  onSelect: (id: string, name: string) => void;
}

const ManagerPicker: React.FC<ManagerPickerProps> = ({
  employees, selectedId, selectedName, onSelect,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = employees.filter(emp => {
    const full = `${emp.firstName} ${emp.lastName} ${emp.jobTitle ?? ""} ${emp.department ?? ""}`.toLowerCase();
    return full.includes(query.toLowerCase());
  });

  const handlePick = (emp: Employee) => {
    onSelect(String(emp.employeeId), `${emp.firstName} ${emp.lastName}`);
    setOpen(false);
    setQuery("");
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect("", "");
  };

  const selected = selectedId
    ? employees.find(e => String(e.employeeId) === selectedId)
    : null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="w-full flex items-center gap-3 px-3 py-2 rounded-md border border-input bg-background text-sm hover:bg-muted/50 transition-colors text-left"
        >
          {selected ? (
            <>
              <EmployeeAvatar
                profilePicture={selected.profilePicture}
                firstName={selected.firstName}
                lastName={selected.lastName}
                className="w-7 h-7 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{selected.firstName} {selected.lastName}</p>
                {selected.jobTitle && (
                  <p className="text-xs text-muted-foreground truncate">{selected.jobTitle}</p>
                )}
              </div>
              <span
                role="button"
                tabIndex={0}
                onClick={handleClear}
                onKeyDown={e => e.key === "Enter" && handleClear(e as unknown as React.MouseEvent)}
                className="ml-auto text-muted-foreground hover:text-foreground"
              >
                <X className="w-3.5 h-3.5" />
              </span>
            </>
          ) : (
            <>
              <UserCheck className="w-4 h-4 text-muted-foreground shrink-0" />
              <span className="text-muted-foreground">
                {selectedName || "Select from existing employees…"}
              </span>
            </>
          )}
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden">
        <DialogHeader className="px-4 pt-4 pb-3 border-b">
          <DialogTitle className="text-sm font-semibold">Select Branch Manager</DialogTitle>
        </DialogHeader>

        <div className="px-3 py-2 border-b">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              autoFocus
              placeholder="Search by name, job title…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="pl-8 h-8 text-sm"
            />
          </div>
        </div>

        <div className="max-h-72 overflow-y-auto py-1">
          {filtered.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-6">No employees found.</p>
          ) : (
            filtered.map(emp => {
              const isSelected = String(emp.employeeId) === selectedId;
              return (
                <button
                  key={emp.employeeId}
                  type="button"
                  onClick={() => handlePick(emp)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted/60 transition-colors ${
                    isSelected ? "bg-primary/5" : ""
                  }`}
                >
                  <EmployeeAvatar
                    profilePicture={emp.profilePicture}
                    firstName={emp.firstName}
                    lastName={emp.lastName}
                    className="w-8 h-8 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {emp.firstName} {emp.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {[emp.jobTitle, emp.department, emp.branchName]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t bg-muted/30">
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Mail className="w-3 h-3" />
            A notification email will be sent to the selected manager.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const Branches = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [branches, setBranches] = useState<Branch[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showEmpDialog, setShowEmpDialog] = useState(false);
  const [showVehDialog, setShowVehDialog] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<BranchWithDetails | null>(null);
  const [availableEmployees, setAvailableEmployees] = useState<EmployeeDTO[]>([]);
  const [availableVehicles, setAvailableVehicles] = useState<VehicleDTO[]>([]);
  const [processing, setProcessing] = useState(false);
  const [formData, setFormData] = useState({ ...emptyForm });
  const canAdmin = user?.role === "admin";

  // ─── Data Fetching ──────────────────────────────────────────────────────────
  const fetchAll = useCallback(async () => {
    try {
      setLoading(true);
      const [branchData, empData] = await Promise.all([
        branchService.getAllBranches(),
        employeeService.getAllEmployees(),
      ]);
      setBranches(branchData);
      setEmployees(empData);
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setLoading(false); }
  }, [toast]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  // ─── Form Helpers ───────────────────────────────────────────────────────────
  const handleBranchNameChange = (branchName: string) => {
    setFormData(f => ({ 
      ...f, 
      branchName, 
      location: PROVINCE_LOCATIONS[branchName] || "",
      // Auto-assign branch code
      branchCode: BRANCH_CODES[branchName] || ""
    }));
  };

  const handleManagerSelect = (managerId: string, managerName: string) => {
    const emp = employees.find(e => String(e.employeeId) === managerId);
    setFormData(f => ({ ...f, managerId, manager: managerName }));
    if (emp) {
      console.log(`Manager assignment: ${emp.firstName} ${emp.lastName} (${emp.email}) to branch`);
    }
  };

  // ─── CRUD Handlers ──────────────────────────────────────────────────────────
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.branchName) {
      toast({ title: "Required", description: "Select a branch name", variant: "destructive" }); 
      return;
    }
    try {
      setProcessing(true);
      await branchService.createBranch({
        branchName: formData.branchName,
        branchCode: BRANCH_CODES[formData.branchName],
        location: formData.location,
        manager: formData.manager,
        phone: formData.phone,
        email: formData.email,
        status: formData.status,
        reportsOrNotes: formData.reportsOrNotes,
      });
      toast({ title: "Branch created", description: `${formData.branchName} added successfully.` });
      setFormData({ ...emptyForm });
      setShowCreateDialog(false);
      await fetchAll();
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setProcessing(false); }
  };

  const openEdit = (branch: Branch) => {
    setFormData({
      branchName: branch.branchName || "", 
      location: branch.location || "",
      manager: branch.manager || "", 
      managerId: "",
      phone: branch.phone || "", 
      email: branch.email || "",
      status: branch.status || "Active",
      reportsOrNotes: (branch as { reportsOrNotes?: string }).reportsOrNotes || "",
    });
    setSelectedBranch(branch as BranchWithDetails);
    setShowEditDialog(true);
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBranch?.branchId) return;
    try {
      setProcessing(true);
      await branchService.updateBranch(selectedBranch.branchId, {
        branchName: formData.branchName,
        branchCode: BRANCH_CODES[formData.branchName] ?? selectedBranch.branchCode,
        location: formData.location,
        manager: formData.manager,
        phone: formData.phone,
        email: formData.email,
        status: formData.status,
        reportsOrNotes: formData.reportsOrNotes,
      });
      toast({ title: "Branch updated" });
      setShowEditDialog(false);
      await fetchAll();
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setProcessing(false); }
  };

  const handleDelete = async (branchId: number | undefined, name: string) => {
    if (!branchId || !window.confirm(`Delete "${name}"? This action cannot be undone.`)) return;
    try {
      setProcessing(true);
      await branchService.deleteBranch(branchId);
      toast({ title: "Deleted", description: `${name} removed successfully.` });
      await fetchAll();
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setProcessing(false); }
  };

  const handleViewDetails = async (branch: Branch) => {
    if (!branch.branchId) return;
    try {
      const details = await branchService.getBranchDetails(branch.branchId);
      setSelectedBranch(details);
      setShowDetailsDialog(true);
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    }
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
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    }
  };

  const openManageVehicles = async (branch: Branch) => {
    if (!branch.branchId) return;
    try {
      const [vehList, details] = await Promise.all([
        branchService.getAvailableVehicles(),
        branchService.getBranchDetails(branch.branchId),
      ]);
      setAvailableVehicles(vehList);
      setSelectedBranch(details);
      setShowVehDialog(true);
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    }
  };

  const handleAssignEmployee = async (employeeId: number | undefined) => {
    if (!selectedBranch?.branchId || !employeeId) return;
    try {
      setProcessing(true);
      await branchService.assignEmployeeToBranch(selectedBranch.branchId, employeeId);
      const updated = await branchService.getBranchDetails(selectedBranch.branchId);
      setSelectedBranch(updated);
      setAvailableEmployees(prev => prev.filter(e => e.employeeId !== employeeId));
      await fetchAll();
      toast({ title: "Success", description: "Employee assigned successfully" });
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setProcessing(false); }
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
      await fetchAll();
      toast({ title: "Success", description: "Employee removed from branch" });
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setProcessing(false); }
  };

  const handleAssignVehicle = async (vehicleId: number | undefined) => {
    if (!selectedBranch?.branchId || !vehicleId) return;
    try {
      setProcessing(true);
      await branchService.assignVehicleToBranch(selectedBranch.branchId, vehicleId);
      const updated = await branchService.getBranchDetails(selectedBranch.branchId);
      setSelectedBranch(updated);
      setAvailableVehicles(prev => prev.filter(v => v.vehicleId !== vehicleId));
      await fetchAll();
      toast({ title: "Success", description: "Vehicle assigned successfully" });
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setProcessing(false); }
  };

  const handleUnassignVehicle = async (vehicleId: number | undefined) => {
    if (!selectedBranch?.branchId || !vehicleId) return;
    try {
      setProcessing(true);
      await branchService.unassignVehicleFromBranch(selectedBranch.branchId, vehicleId);
      const [updated, vehList] = await Promise.all([
        branchService.getBranchDetails(selectedBranch.branchId),
        branchService.getAvailableVehicles(),
      ]);
      setSelectedBranch(updated);
      setAvailableVehicles(vehList);
      await fetchAll();
      toast({ title: "Success", description: "Vehicle removed from branch" });
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setProcessing(false); }
  };

  // ─── Derived Stats ──────────────────────────────────────────────────────────
  const totalEmployees = branches.reduce((a, b) => a + (b.totalEmployees || 0), 0);
  const totalVehicles  = branches.reduce((a, b) => a + (b.totalVehicles  || 0), 0);
  const activeBranches = branches.filter(b => (b.status || "Active") === "Active").length;

  const filtered = branches.filter(b =>
    b.branchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (b.branchCode || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ─── Branch Name Select (grouped by province) ───────────────────────────────
  const BranchNameSelect = ({ isEdit = false }: { isEdit?: boolean }) => (
    isEdit ? (
      <Input
        value={formData.branchName}
        onChange={e => setFormData(f => ({ ...f, branchName: e.target.value }))}
      />
    ) : (
      <Select value={formData.branchName} onValueChange={handleBranchNameChange}>
        <SelectTrigger><SelectValue placeholder="Choose a branch…" /></SelectTrigger>
        <SelectContent className="max-h-72">
          {PROVINCE_ORDER.map(province => {
            const list = BRANCHES_BY_PROVINCE[province];
            if (!list?.length) return null;
            return (
              <React.Fragment key={province}>
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/60 flex items-center gap-1.5 sticky top-0 z-10">
                  <span>{PROVINCE_ICONS[province]}</span>
                  <span>{province}</span>
                </div>
                {list.map(name => (
                  <SelectItem key={name} value={name} className="pl-6">
                    <span className="flex items-center gap-2">
                      {name}
                      <span className="text-xs font-mono text-muted-foreground">{BRANCH_CODES[name]}</span>
                    </span>
                  </SelectItem>
                ))}
              </React.Fragment>
            );
          })}
        </SelectContent>
      </Select>
    )
  );

  // ─── Shared Form Fields ─────────────────────────────────────────────────────
  const BranchFormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
    <div className="space-y-4">
      {/* Branch Name */}
      <div className="space-y-1.5">
        <Label>{isEdit ? "Branch Name" : "Select RITCO Branch *"}</Label>
        <BranchNameSelect isEdit={isEdit} />
      </div>

      {/* Branch Code (read-only, auto-resolved) */}
      {formData.branchName && (
        <div className="space-y-1.5">
          <Label>Branch Code</Label>
          <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-input bg-muted/40">
            <Hash className="w-4 h-4 text-violet-500 shrink-0" />
            <span className="font-mono text-sm font-semibold text-violet-700 dark:text-violet-300">
              {BRANCH_CODES[formData.branchName] ?? "—"}
            </span>
            <span className="text-xs text-muted-foreground ml-1">(auto-assigned)</span>
          </div>
        </div>
      )}

      {/* Province / Location */}
      <div className="space-y-1.5">
        <Label>Province / Location {!isEdit && "(auto-filled)"}</Label>
        <Input
          value={formData.location}
          readOnly={!isEdit}
          onChange={e => setFormData(f => ({ ...f, location: e.target.value }))}
          className={!isEdit ? "bg-muted text-muted-foreground" : ""}
          placeholder="Province"
        />
      </div>

      {/* Branch Manager */}
      <div className="space-y-1.5">
        <Label className="flex items-center gap-1.5">
          <UserCheck className="w-4 h-4 text-primary" />
          Branch Manager
        </Label>
        <ManagerPicker
          employees={employees}
          selectedId={formData.managerId}
          selectedName={formData.manager}
          onSelect={handleManagerSelect}
        />
        <p className="text-xs text-muted-foreground">
          Choose from registered employees. A notification email will be sent on save.
        </p>
      </div>

      {/* Phone & Email */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Phone</Label>
          <Input
            placeholder="+250…"
            value={formData.phone}
            onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))}
          />
        </div>
        <div className="space-y-1.5">
          <Label>Email</Label>
          <Input
            type="email"
            placeholder="branch@ritco.rw"
            value={formData.email}
            onChange={e => setFormData(f => ({ ...f, email: e.target.value }))}
          />
        </div>
      </div>

      {/* Status */}
      <div className="space-y-1.5">
        <Label>Status</Label>
        <Select value={formData.status} onValueChange={val => setFormData(f => ({ ...f, status: val }))}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Notes */}
      <div className="space-y-1.5">
        <Label>Notes / Reports</Label>
        <Textarea
          placeholder="Any additional notes…"
          rows={2}
          value={formData.reportsOrNotes}
          onChange={e => setFormData(f => ({ ...f, reportsOrNotes: e.target.value }))}
        />
      </div>
    </div>
  );

  // ─── Loading State ──────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground text-sm">Loading branches…</p>
        </div>
      </div>
    );
  }

  // ─── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6 p-1 animate-fade-in">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            Branches
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Manage RITCO branches across Rwanda</p>
        </div>

        {canAdmin && (
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button className="shadow-lg shadow-violet-500/20">
                <Plus className="w-4 h-4 mr-2" />Add Branch
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
              <DialogHeader><DialogTitle>Create New Branch</DialogTitle></DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4 pt-2">
                <BranchFormFields />
                <Button type="submit" disabled={processing || !formData.branchName} className="w-full">
                  {processing ? "Creating…" : "Create Branch"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { title: "Total Branches",  value: branches.length, icon: <Building2 className="w-5 h-5" />,    color: "from-violet-500 to-purple-600" },
          { title: "Active Branches", value: activeBranches,  icon: <CheckCircle2 className="w-5 h-5" />, color: "from-emerald-500 to-teal-500" },
          { title: "Total Employees", value: totalEmployees,  icon: <Users className="w-5 h-5" />,        color: "from-blue-500 to-blue-600" },
          { title: "Total Vehicles",  value: totalVehicles,   icon: <Car className="w-5 h-5" />,          color: "from-amber-500 to-orange-500" },
        ].map(s => (
          <div key={s.title} className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm">
            <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.color} opacity-10 rounded-bl-[50px]`} />
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white`}>{s.icon}</div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</p>
                <p className="text-2xl font-black">{s.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="flex gap-2">
        <Input
          placeholder="Search by name, location, manager, or branch code…"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="flex-1"
        />
        {searchTerm && (
          <Button variant="outline" onClick={() => setSearchTerm("")} className="px-3">
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Branch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.length > 0 ? filtered.map(branch => (
          <Card key={branch.branchId} className="border-border/40 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 bg-white dark:bg-slate-900">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  {/* Branch name + code badge on same row */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <CardTitle className="text-lg font-black">{branch.branchName}</CardTitle>
                    <BranchCodeBadge code={branch.branchCode || resolveBranchCode(branch)} />
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    {branch.location || "Location not set"}
                  </div>
                  {branch.manager && (
                    <div className="flex items-center gap-2 mt-1">
                      {(() => {
                        const mgr = employees.find(
                          e => `${e.firstName} ${e.lastName}` === branch.manager
                        );
                        return mgr ? (
                          <EmployeeAvatar
                            profilePicture={mgr.profilePicture}
                            firstName={mgr.firstName}
                            lastName={mgr.lastName}
                            className="w-5 h-5"
                          />
                        ) : null;
                      })()}
                      <p className="text-xs text-muted-foreground">
                        Manager: <span className="font-semibold text-foreground">{branch.manager}</span>
                      </p>
                    </div>
                  )}
                </div>
                <StatusBadge status={branch.status} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { label: "Employees", value: branch.totalEmployees || 0, icon: <Users className="w-4 h-4 text-blue-500" /> },
                  { label: "Vehicles",  value: branch.totalVehicles  || 0, icon: <Car   className="w-4 h-4 text-violet-500" /> },
                ].map(item => (
                  <div key={item.label} className="p-3 rounded-xl bg-muted/40 border border-border/30">
                    <div className="flex items-center gap-2 mb-1">{item.icon}<span className="text-xs text-muted-foreground">{item.label}</span></div>
                    <p className="text-2xl font-black">{item.value}</p>
                  </div>
                ))}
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
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewDetails(branch)}>
                  <Eye className="w-4 h-4 mr-1" />Details
                </Button>
                {canAdmin && (
                  <>
                    <Button variant="outline" size="sm" title="Manage employees" onClick={() => openManageEmployees(branch)}>
                      <Users className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" title="Manage vehicles" onClick={() => openManageVehicles(branch)}>
                      <Car className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" title="Edit" onClick={() => openEdit(branch)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline" size="sm" title="Delete" disabled={processing}
                      onClick={() => handleDelete(branch.branchId, branch.branchName || "")}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        )) : (
          <div className="col-span-full py-16 text-center text-muted-foreground">
            <Building2 className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="font-medium">{searchTerm ? "No branches match your search" : "No branches yet"}</p>
            {!searchTerm && canAdmin && (
              <p className="text-sm mt-1 opacity-70">Click <strong>Add Branch</strong> to get started.</p>
            )}
          </div>
        )}
      </div>

      {/* Edit Dialog */}
      {canAdmin && (
        <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
          <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                Edit Branch — {selectedBranch?.branchName}
                {selectedBranch && (
                  <BranchCodeBadge code={selectedBranch.branchCode || resolveBranchCode(selectedBranch)} />
                )}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleEdit} className="space-y-4 pt-2">
              <BranchFormFields isEdit />
              <Button type="submit" disabled={processing} className="w-full">
                {processing ? "Saving…" : "Save Changes"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedBranch?.branchName}
              {selectedBranch && (
                <BranchCodeBadge code={selectedBranch.branchCode || resolveBranchCode(selectedBranch)} />
              )}
              <span className="text-muted-foreground font-normal">— Details</span>
            </DialogTitle>
          </DialogHeader>
          {selectedBranch && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Employees", value: selectedBranch.totalEmployees || 0, icon: <Users className="w-4 h-4" /> },
                  { label: "Vehicles",  value: selectedBranch.totalVehicles  || 0, icon: <Car   className="w-4 h-4" /> },
                ].map(item => (
                  <div key={item.label} className="p-3 rounded-xl bg-muted/40">
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                      {item.icon}<span className="text-xs">{item.label}</span>
                    </div>
                    <p className="text-2xl font-black">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Manager info */}
              {selectedBranch.manager && (() => {
                const mgr = employees.find(
                  e => `${e.firstName} ${e.lastName}` === selectedBranch.manager
                );
                return (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border/30">
                    {mgr ? (
                      <EmployeeAvatar
                        profilePicture={mgr.profilePicture}
                        firstName={mgr.firstName}
                        lastName={mgr.lastName}
                        className="w-10 h-10"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                        <UserCheck className="w-5 h-5 text-muted-foreground" />
                      </div>
                    )}
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Branch Manager</p>
                      <p className="font-semibold text-sm">{selectedBranch.manager}</p>
                      {mgr?.jobTitle && <p className="text-xs text-muted-foreground">{mgr.jobTitle}</p>}
                    </div>
                  </div>
                );
              })()}

              <div className="grid grid-cols-2 gap-4 text-sm">
                {([
                  ["Branch Code", selectedBranch.branchCode || resolveBranchCode(selectedBranch)],
                  ["Location",    selectedBranch.location],
                  ["Phone",       selectedBranch.phone],
                  ["Email",       selectedBranch.email],
                  ["Status",      selectedBranch.status],
                  ["Notes",       (selectedBranch as any).reportsOrNotes],
                ] as [string, string | undefined][]).filter(([, v]) => v && v !== "null").map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                    {label === "Branch Code" ? (
                      <BranchCodeBadge code={value!} />
                    ) : (
                      <p className="font-semibold">{value}</p>
                    )}
                  </div>
                ))}
              </div>

              <Tabs defaultValue="employees">
                <TabsList className="w-full">
                  <TabsTrigger value="employees" className="flex-1">
                    Employees ({selectedBranch.employees?.length || 0})
                  </TabsTrigger>
                  <TabsTrigger value="vehicles" className="flex-1">
                    Vehicles ({selectedBranch.vehicles?.length || 0})
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="employees" className="mt-3 space-y-2">
                  {(selectedBranch.employees?.length || 0) > 0 ? selectedBranch.employees!.map(emp => {
                    const fullEmp = employees.find(e => e.employeeId === emp.employeeId);
                    return (
                      <div key={emp.employeeId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40 border border-border/30">
                        <div className="flex items-center gap-3">
                          <EmployeeAvatar
                            profilePicture={fullEmp?.profilePicture}
                            firstName={emp.firstName}
                            lastName={emp.lastName}
                            className="w-8 h-8"
                          />
                          <div>
                            <p className="text-sm font-semibold">{emp.firstName} {emp.lastName}</p>
                            <p className="text-xs text-muted-foreground">{emp.jobTitle}{emp.department ? ` · ${emp.department}` : ""}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs">{emp.status || "Active"}</Badge>
                      </div>
                    );
                  }) : (
                    <p className="text-sm text-muted-foreground text-center py-4">No employees assigned.</p>
                  )}
                </TabsContent>
                <TabsContent value="vehicles" className="mt-3 space-y-2">
                  {(selectedBranch.vehicles?.length || 0) > 0 ? selectedBranch.vehicles!.map(v => (
                    <div key={v.vehicleId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40 border border-border/30">
                      <div>
                        <p className="text-sm font-semibold">{v.registrationNumber}</p>
                        <p className="text-xs text-muted-foreground">{v.makeModel}{v.driverName ? ` · ${v.driverName}` : ""}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">{v.status || "Active"}</Badge>
                    </div>
                  )) : (
                    <p className="text-sm text-muted-foreground text-center py-4">No vehicles assigned.</p>
                  )}
                </TabsContent>
              </Tabs>
              <Button onClick={() => setShowDetailsDialog(false)} className="w-full">Close</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Manage Employees Dialog */}
      {canAdmin && (
        <Dialog open={showEmpDialog} onOpenChange={setShowEmpDialog}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                Manage Employees — {selectedBranch?.branchName}
                {selectedBranch && (
                  <BranchCodeBadge code={selectedBranch.branchCode || resolveBranchCode(selectedBranch)} />
                )}
              </DialogTitle>
            </DialogHeader>
            {selectedBranch && (
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-semibold mb-2">Assigned ({selectedBranch.employees?.length || 0})</p>
                  {(selectedBranch.employees?.length || 0) > 0 ? (
                    <div className="space-y-2">
                      {selectedBranch.employees!.map(emp => {
                        const fullEmp = employees.find(e => e.employeeId === emp.employeeId);
                        return (
                          <div key={emp.employeeId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40">
                            <div className="flex items-center gap-3">
                              <EmployeeAvatar
                                profilePicture={fullEmp?.profilePicture}
                                firstName={emp.firstName}
                                lastName={emp.lastName}
                                className="w-8 h-8"
                              />
                              <div>
                                <p className="text-sm font-semibold">{emp.firstName} {emp.lastName}</p>
                                <p className="text-xs text-muted-foreground">{emp.jobTitle}</p>
                              </div>
                            </div>
                            <Button size="sm" variant="destructive" disabled={processing} onClick={() => handleUnassignEmployee(emp.employeeId)}>
                              <X className="w-3 h-3 mr-1" />Remove
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground py-2">No employees assigned.</p>
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Available ({availableEmployees.length})</p>
                  {availableEmployees.length > 0 ? (
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {availableEmployees.map(emp => {
                        const fullEmp = employees.find(e => e.employeeId === emp.employeeId);
                        return (
                          <div key={emp.employeeId} className="flex items-center justify-between p-2.5 rounded-lg border border-border/40">
                            <div className="flex items-center gap-3">
                              <EmployeeAvatar
                                profilePicture={fullEmp?.profilePicture}
                                firstName={emp.firstName}
                                lastName={emp.lastName}
                                className="w-8 h-8"
                              />
                              <div>
                                <p className="text-sm font-semibold">{emp.firstName} {emp.lastName}</p>
                                <p className="text-xs text-muted-foreground">{emp.jobTitle}</p>
                              </div>
                            </div>
                            <Button size="sm" disabled={processing} onClick={() => handleAssignEmployee(emp.employeeId)}>
                              <Plus className="w-3 h-3 mr-1" />Assign
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground py-2">All employees are already assigned.</p>
                  )}
                </div>
                <Button onClick={() => setShowEmpDialog(false)} className="w-full">Done</Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Manage Vehicles Dialog */}
      {canAdmin && (
        <Dialog open={showVehDialog} onOpenChange={setShowVehDialog}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                Manage Vehicles — {selectedBranch?.branchName}
                {selectedBranch && (
                  <BranchCodeBadge code={selectedBranch.branchCode || resolveBranchCode(selectedBranch)} />
                )}
              </DialogTitle>
            </DialogHeader>
            {selectedBranch && (
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-semibold mb-2">Assigned ({selectedBranch.vehicles?.length || 0})</p>
                  {(selectedBranch.vehicles?.length || 0) > 0 ? (
                    <div className="space-y-2">
                      {selectedBranch.vehicles!.map(v => (
                        <div key={v.vehicleId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40">
                          <div>
                            <p className="text-sm font-semibold">{v.registrationNumber}</p>
                            <p className="text-xs text-muted-foreground">{v.makeModel}</p>
                          </div>
                          <Button size="sm" variant="destructive" disabled={processing} onClick={() => handleUnassignVehicle(v.vehicleId)}>
                            <X className="w-3 h-3 mr-1" />Remove
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground py-2">No vehicles assigned.</p>
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Available ({availableVehicles.length})</p>
                  {availableVehicles.length > 0 ? (
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {availableVehicles.map(v => (
                        <div key={v.vehicleId} className="flex items-center justify-between p-2.5 rounded-lg border border-border/40">
                          <div>
                            <p className="text-sm font-semibold">{v.registrationNumber}</p>
                            <p className="text-xs text-muted-foreground">{v.makeModel}</p>
                          </div>
                          <Button size="sm" disabled={processing} onClick={() => handleAssignVehicle(v.vehicleId)}>
                            <Plus className="w-3 h-3 mr-1" />Assign
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground py-2">All vehicles are already assigned.</p>
                  )}
                </div>
                <Button onClick={() => setShowVehDialog(false)} className="w-full">Done</Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

    </div>
  );
};

export default Branches;