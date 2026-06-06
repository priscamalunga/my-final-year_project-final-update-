// src/pages/Vehicles.tsx
import React, { useState, useEffect, useCallback } from "react";
import {
  Car, Plus, Search, Trash2, Eye, Edit2, X, Building2,
  Filter, CheckCircle2, Wrench, AlertCircle, User,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import StatCard from "@/components/StatCard";
import { useAuth } from "@/contexts/AuthContext";
import vehicleService, { Vehicle } from "@/services/vehicleService";
import branchService, { Branch } from "@/services/branchService";
import { useToast } from "@/hooks/use-toast";

// ─── Status badge ──────────────────────────────────────────────────────────────
const StatusBadge: React.FC<{ status?: string }> = ({ status = "Active" }) => {
  const map: Record<string, string> = {
    "Active":             "bg-emerald-100 text-emerald-800",
    "Inactive":           "bg-slate-100   text-slate-600",
    "Under Maintenance":  "bg-red-100     text-red-700",
    "In Service":         "bg-amber-100   text-amber-700",
  };
  const icons: Record<string, React.ReactNode> = {
    "Active":             <CheckCircle2 className="w-3 h-3" />,
    "Inactive":           <X className="w-3 h-3" />,
    "Under Maintenance":  <Wrench className="w-3 h-3" />,
    "In Service":         <AlertCircle className="w-3 h-3" />,
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${map[status] ?? map["Active"]}`}>
      {icons[status] ?? icons["Active"]} {status}
    </span>
  );
};

// ─── Empty form ───────────────────────────────────────────────────────────────
const emptyForm = {
  registrationNumber: "",
  makeModel: "",
  category: "",
  capacity: "",
  driverName: "",
  fuelType: "",
  insuranceExpiry: "",
  serviceDueDate: "",
  status: "Active",
  branchId: "",
};

const VEHICLE_STATUSES = ["Active", "Inactive", "Under Maintenance", "In Service"];
const VEHICLE_CATEGORIES = ["Bus", "Mini-bus", "Car", "Truck", "Van", "Motorcycle"];
const FUEL_TYPES = ["Petrol", "Diesel", "Electric", "Hybrid"];

// ─── Main component ───────────────────────────────────────────────────────────
const Vehicles: React.FC = () => {
  const { user }  = useAuth();
  const { toast } = useToast();
  const isAdmin   = user?.role === "admin";

  const [vehicles,       setVehicles]       = useState<Vehicle[]>([]);
  const [branches,       setBranches]       = useState<Branch[]>([]);
  const [loading,        setLoading]        = useState(true);
  const [search,         setSearch]         = useState("");
  const [statusFilter,   setStatusFilter]   = useState("all");
  const [branchFilter,   setBranchFilter]   = useState("all");
  const [showAdd,        setShowAdd]        = useState(false);
  const [showEdit,       setShowEdit]       = useState(false);
  const [showView,       setShowView]       = useState(false);
  const [selected,       setSelected]       = useState<Vehicle | null>(null);
  const [form,           setForm]           = useState({ ...emptyForm });
  const [submitting,     setSubmitting]     = useState(false);

  // ── Fetch ──
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [v, b] = await Promise.all([
        vehicleService.getAllVehicles(),
        branchService.getAllBranches(),
      ]);
      setVehicles(v);
      setBranches(b);
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  // ── Helpers ──
  const set  = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }));
  const setS = (field: string) => (val: string) =>
    setForm(f => ({ ...f, [field]: val }));

  const openEdit = (v: Vehicle) => {
    setSelected(v);
    setForm({
      registrationNumber: v.registrationNumber ?? "",
      makeModel:          v.makeModel          ?? "",
      category:           v.category           ?? "",
      capacity:           v.capacity != null ? String(v.capacity) : "",
      driverName:         v.driverName         ?? "",
      fuelType:           v.fuelType           ?? "",
      insuranceExpiry:    v.insuranceExpiry    ?? "",
      serviceDueDate:     v.serviceDueDate     ?? "",
      status:             v.status             ?? "Active",
      branchId:           v.branchId != null ? String(v.branchId) : "",
    });
    setShowEdit(true);
  };

  // ── CRUD ──
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.registrationNumber || !form.makeModel) {
      toast({ title: "Required", description: "Registration number and model are required.", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      await vehicleService.createVehicle({
        ...form,
        capacity: form.capacity ? Number(form.capacity) : undefined,
        branchId: form.branchId ? Number(form.branchId) : undefined,
      });
      toast({ title: "Vehicle added", description: `${form.registrationNumber} registered successfully.` });
      setShowAdd(false);
      setForm({ ...emptyForm });
      fetchData();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally { setSubmitting(false); }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected?.vehicleId) return;
    setSubmitting(true);
    try {
      await vehicleService.updateVehicle(selected.vehicleId, {
        ...form,
        capacity: form.capacity ? Number(form.capacity) : undefined,
        branchId: form.branchId ? Number(form.branchId) : undefined,
      });
      toast({ title: "Updated", description: "Vehicle updated successfully." });
      setShowEdit(false);
      fetchData();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally { setSubmitting(false); }
  };

  const handleStatusToggle = async (v: Vehicle) => {
    if (!v.vehicleId) return;
    const newStatus = v.status === "Active" ? "Inactive" : "Active";
    try {
      await vehicleService.updateVehicle(v.vehicleId, { ...v, status: newStatus });
      toast({ title: "Status updated", description: `${v.registrationNumber} is now ${newStatus}.` });
      fetchData();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const handleDelete = async (v: Vehicle) => {
    if (!v.vehicleId || !window.confirm(`Delete ${v.registrationNumber}? This cannot be undone.`)) return;
    try {
      await vehicleService.deleteVehicle(v.vehicleId);
      toast({ title: "Deleted", description: `${v.registrationNumber} removed.` });
      fetchData();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  // ── Filter ──
  const filtered = vehicles.filter(v => {
    const matchSearch =
      v.registrationNumber?.toLowerCase().includes(search.toLowerCase()) ||
      v.makeModel?.toLowerCase().includes(search.toLowerCase()) ||
      v.driverName?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || v.status === statusFilter;
    const matchBranch = branchFilter === "all" || String(v.branchId) === branchFilter;
    return matchSearch && matchStatus && matchBranch;
  });

  // ── Stats ──
  const total       = vehicles.length;
  const active      = vehicles.filter(v => v.status === "Active").length;
  const maintenance = vehicles.filter(v => v.status === "Under Maintenance").length;
  const assigned    = vehicles.filter(v => v.branchId).length;

  // ── Vehicle form (reused for add + edit) ──
  const VehicleForm: React.FC<{ onSubmit: (e: React.FormEvent) => void }> = ({ onSubmit }) => (
    <form onSubmit={onSubmit} className="space-y-4 pt-2">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Plate Number *</Label>
          <Input placeholder="RAA 000 A" value={form.registrationNumber} onChange={set("registrationNumber")} />
        </div>
        <div className="space-y-1.5">
          <Label>Make / Model *</Label>
          <Input placeholder="Toyota Coaster" value={form.makeModel} onChange={set("makeModel")} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Vehicle Type</Label>
          <Select value={form.category} onValueChange={setS("category")}>
            <SelectTrigger><SelectValue placeholder="Select type…" /></SelectTrigger>
            <SelectContent>
              {VEHICLE_CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Capacity</Label>
          <Input type="number" placeholder="e.g. 30" value={form.capacity} onChange={set("capacity")} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Fuel Type</Label>
          <Select value={form.fuelType} onValueChange={setS("fuelType")}>
            <SelectTrigger><SelectValue placeholder="Select fuel…" /></SelectTrigger>
            <SelectContent>
              {FUEL_TYPES.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Assigned Driver</Label>
          <Input placeholder="Driver name" value={form.driverName} onChange={set("driverName")} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Insurance Expiry</Label>
          <Input type="date" value={form.insuranceExpiry} onChange={set("insuranceExpiry")} />
        </div>
        <div className="space-y-1.5">
          <Label>Service Due Date</Label>
          <Input type="date" value={form.serviceDueDate} onChange={set("serviceDueDate")} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Status</Label>
          <Select value={form.status} onValueChange={setS("status")}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {VEHICLE_STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Assign to Branch</Label>
          <Select value={form.branchId} onValueChange={setS("branchId")}>
            <SelectTrigger><SelectValue placeholder="Select branch…" /></SelectTrigger>
            <SelectContent className="max-h-56">
              <SelectItem value="">-- No Branch --</SelectItem>
              {branches.map(b => (
                <SelectItem key={b.branchId} value={String(b.branchId)}>
                  {b.branchName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button type="submit" className="w-full" disabled={submitting}>
        {submitting ? "Saving…" : "Save Vehicle"}
      </Button>
    </form>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-muted-foreground">Loading vehicles…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Vehicles</h1>
          <p className="text-muted-foreground mt-1">Manage fleet and branch assignments</p>
        </div>
        {isAdmin && (
          <Dialog open={showAdd} onOpenChange={open => { setShowAdd(open); if (!open) setForm({ ...emptyForm }); }}>
            <DialogTrigger asChild>
              <Button><Plus className="w-4 h-4 mr-2" /> Add Vehicle</Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader><DialogTitle>Register New Vehicle</DialogTitle></DialogHeader>
              <VehicleForm onSubmit={handleCreate} />
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard title="Total Vehicles"   value={String(total)}       icon={<Car className="w-5 h-5" />} />
        <StatCard title="Active"           value={String(active)}      icon={<CheckCircle2 className="w-5 h-5" />} />
        <StatCard title="Maintenance"      value={String(maintenance)} icon={<Wrench className="w-5 h-5" />} />
        <StatCard title="Branch Assigned"  value={String(assigned)}    icon={<Building2 className="w-5 h-5" />} />
      </div>

      {/* ── Filters ── */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search by plate, model or driver…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-44">
            <Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {VEHICLE_STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={branchFilter} onValueChange={setBranchFilter}>
          <SelectTrigger className="w-full sm:w-44">
            <Building2 className="w-4 h-4 mr-2" /><SelectValue placeholder="Branch" />
          </SelectTrigger>
          <SelectContent className="max-h-56">
            <SelectItem value="all">All Branches</SelectItem>
            {branches.map(b => (
              <SelectItem key={b.branchId} value={String(b.branchId)}>{b.branchName}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {(search || statusFilter !== "all" || branchFilter !== "all") && (
          <Button variant="outline" className="px-3" onClick={() => { setSearch(""); setStatusFilter("all"); setBranchFilter("all"); }}>
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* ── Table ── */}
      <Card className="border-border/50">
        <CardContent className="pt-0">
          {filtered.length > 0 ? (
            <div className="overflow-x-auto rounded-lg border border-border/40">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 hover:bg-muted/30">
                    <TableHead>Vehicle</TableHead>
                    <TableHead className="hidden md:table-cell">Type / Capacity</TableHead>
                    <TableHead className="hidden lg:table-cell">Driver</TableHead>
                    <TableHead className="hidden lg:table-cell">Branch</TableHead>
                    <TableHead className="hidden xl:table-cell">Insurance</TableHead>
                    <TableHead>Status</TableHead>
                    {isAdmin && <TableHead className="text-right">Actions</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map(v => {
                    const branch = branches.find(b => b.branchId === v.branchId);
                    const insExpired = v.insuranceExpiry && new Date(v.insuranceExpiry) < new Date();
                    return (
                      <TableRow key={v.vehicleId} className="hover:bg-muted/20 transition-colors">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                              <Car className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-sm text-foreground">{v.registrationNumber}</p>
                              <p className="text-xs text-muted-foreground">{v.makeModel}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-sm">
                          <p className="font-medium">{v.category || "—"}</p>
                          <p className="text-xs text-muted-foreground">{v.capacity ? `${v.capacity} seats` : ""}</p>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-sm">
                          {v.driverName
                            ? <span className="flex items-center gap-1.5 text-muted-foreground"><User className="w-3 h-3" />{v.driverName}</span>
                            : <span className="text-muted-foreground/50">—</span>}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-sm">
                          {branch
                            ? <span className="flex items-center gap-1.5"><Building2 className="w-3 h-3 text-primary" />{branch.branchName}</span>
                            : <span className="text-muted-foreground/50 text-xs">Unassigned</span>}
                        </TableCell>
                        <TableCell className="hidden xl:table-cell text-xs">
                          {v.insuranceExpiry
                            ? <span className={insExpired ? "text-red-600 font-semibold" : "text-muted-foreground"}>
                                {insExpired ? "⚠ Expired" : ""} {v.insuranceExpiry}
                              </span>
                            : <span className="text-muted-foreground/50">—</span>}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={v.status} />
                        </TableCell>
                        {isAdmin && (
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1">
                              <Button variant="ghost" size="sm" onClick={() => { setSelected(v); setShowView(true); }}>
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => openEdit(v)}>
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost" size="sm"
                                onClick={() => handleStatusToggle(v)}
                                title={v.status === "Active" ? "Deactivate" : "Activate"}
                              >
                                {v.status === "Active"
                                  ? <X className="w-4 h-4 text-amber-500" />
                                  : <CheckCircle2 className="w-4 h-4 text-green-500" />}
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => handleDelete(v)} className="text-red-500 hover:text-red-600">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        )}
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-16">
              <Car className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-muted-foreground font-medium">
                {search || statusFilter !== "all" ? "No vehicles match your filters" : "No vehicles registered yet"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── Edit Dialog ── */}
      <Dialog open={showEdit} onOpenChange={setShowEdit}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Vehicle — {selected?.registrationNumber}</DialogTitle>
          </DialogHeader>
          <VehicleForm onSubmit={handleUpdate} />
        </DialogContent>
      </Dialog>

      {/* ── View Dialog ── */}
      <Dialog open={showView} onOpenChange={setShowView}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Vehicle Details</DialogTitle></DialogHeader>
          {selected && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Car className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-lg">{selected.registrationNumber}</p>
                  <p className="text-muted-foreground text-sm">{selected.makeModel}</p>
                  <StatusBadge status={selected.status} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                {[
                  ["Type",           selected.category],
                  ["Capacity",       selected.capacity ? `${selected.capacity} seats` : undefined],
                  ["Fuel",           selected.fuelType],
                  ["Driver",         selected.driverName],
                  ["Insurance",      selected.insuranceExpiry],
                  ["Service Due",    selected.serviceDueDate],
                  ["Branch",         branches.find(b => b.branchId === selected.branchId)?.branchName],
                ].filter(([, v]) => v).map(([label, value]) => (
                  <div key={label as string}>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="font-medium">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

    </div>
  );
};

export default Vehicles;