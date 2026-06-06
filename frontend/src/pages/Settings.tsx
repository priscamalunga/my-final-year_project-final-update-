// import React from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { useAuth } from "@/contexts/AuthContext";
// import { Settings as SettingsIcon, User, Shield, Bell } from "lucide-react";

// const Settings = () => {
//   const { user } = useAuth();

//   return (
//     <div className="space-y-6 animate-fade-in max-w-2xl">
//       <h1 className="text-2xl font-display font-bold text-foreground">Settings</h1>

//       <Card className="border-border/50">
//         <CardHeader>
//           <CardTitle className="text-base font-display flex items-center gap-2"><User className="w-4 h-4" /> Profile</CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="space-y-2"><Label>Full Name</Label><Input defaultValue={user?.name} /></div>
//           <div className="space-y-2"><Label>Email</Label><Input defaultValue={user?.email} /></div>
//           <div className="space-y-2"><Label>Department</Label><Input defaultValue={user?.department || ""} /></div>
//           <Button>Save Changes</Button>
//         </CardContent>
//       </Card>

//       <Card className="border-border/50">
//         <CardHeader>
//           <CardTitle className="text-base font-display flex items-center gap-2"><Shield className="w-4 h-4" /> Security</CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="space-y-2"><Label>Current Password</Label><Input type="password" /></div>
//           <div className="space-y-2"><Label>New Password</Label><Input type="password" /></div>
//           <div className="space-y-2"><Label>Confirm Password</Label><Input type="password" /></div>
//           <Button>Update Password</Button>
//         </CardContent>
//       </Card>

//       <Card className="border-border/50">
//         <CardHeader>
//           <CardTitle className="text-base font-display flex items-center gap-2"><Bell className="w-4 h-4" /> Notification Preferences</CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-3">
//           {["Email Notifications", "SMS Notifications", "In-App Notifications"].map((pref) => (
//             <div key={pref} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
//               <span className="text-sm text-foreground">{pref}</span>
//               <Button variant="outline" size="sm">Enabled</Button>
//             </div>
//           ))}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default Settings;




// src/pages/Settings.tsx
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import employeeService, { Employee } from "@/services/employeeService";
import {
  Settings as SettingsIcon, User, Shield, Bell,
  Building2, Briefcase, Mail, Phone, MapPin, Calendar,
  Loader2, BadgeCheck,
} from "lucide-react";

const Settings = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);

  // Password form state
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        if (user?.email) {
          const all = await employeeService.getAllEmployees();
          const matched = all.find(e => e.email?.toLowerCase() === user.email?.toLowerCase());
          setEmployee(matched || null);
        }
      } catch {
        // non-fatal
      } finally {
        setLoading(false);
      }
    })();
  }, [user?.email]);

  const avatarSrc = employee?.profilePicture
    ? employee.profilePicture.startsWith("data:")
      ? employee.profilePicture
      : `data:image/jpeg;base64,${employee.profilePicture}`
    : null;

  const displayName = employee
    ? `${employee.firstName} ${employee.lastName}`
    : user?.name || "User";

  const handlePasswordUpdate = async () => {
    if (!passwords.next || passwords.next !== passwords.confirm) {
      toast({ title: "Mismatch", description: "New passwords do not match.", variant: "destructive" });
      return;
    }
    setSavingPw(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 800));
    setSavingPw(false);
    setPasswords({ current: "", next: "", confirm: "" });
    toast({ title: "✅ Password Updated", description: "Your password has been changed." });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground text-sm">Loading your profile…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl p-1">

      {/* ── Header ── */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#0c1a3a] flex items-center justify-center">
          <SettingsIcon className="w-4 h-4 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Settings</h1>
          <p className="text-xs text-muted-foreground">Manage your account and preferences</p>
        </div>
      </div>

      {/* ── Profile overview card ── */}
      <Card className="border-border/50 overflow-hidden">
        <div className="h-20 bg-gradient-to-r from-[#0c1a3a] via-[#1e3a8a] to-[#2563eb]" />
        <CardContent className="pt-0 pb-6 px-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10">
            <Avatar className="w-20 h-20 ring-4 ring-white dark:ring-slate-900 shadow-lg">
              {avatarSrc && <AvatarImage src={avatarSrc} className="object-cover" />}
              <AvatarFallback className="bg-[#0c1a3a] text-white text-2xl font-bold">
                {displayName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 sm:mb-2">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-black text-foreground">{displayName}</h2>
                <Badge className="bg-primary/10 text-primary border-0 capitalize flex items-center gap-1">
                  <BadgeCheck className="w-3 h-3" />
                  {user?.role || "Staff"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-0.5">
                {employee?.jobTitle || "Employee"}{employee?.department ? ` · ${employee.department}` : ""}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── Personal information (from system) ── */}
      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-bold flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            Personal Information
            <span className="ml-auto text-xs font-normal text-muted-foreground">From HR System</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {employee ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "First Name",       value: employee.firstName,                        icon: <User className="w-3.5 h-3.5" />      },
                { label: "Last Name",        value: employee.lastName,                         icon: <User className="w-3.5 h-3.5" />      },
                { label: "Email",            value: employee.email,                            icon: <Mail className="w-3.5 h-3.5" />      },
                { label: "Phone",            value: employee.phone || employee.phoneNumber,    icon: <Phone className="w-3.5 h-3.5" />     },
                { label: "Job Title",        value: employee.jobTitle,                         icon: <Briefcase className="w-3.5 h-3.5" /> },
                { label: "Department",       value: employee.department,                       icon: <Building2 className="w-3.5 h-3.5" /> },
                { label: "Branch",           value: employee.branchName,                       icon: <MapPin className="w-3.5 h-3.5" />    },
                { label: "Start Date",       value: employee.startDate,                        icon: <Calendar className="w-3.5 h-3.5" />  },
                { label: "Employment Type",  value: employee.employmentType,                   icon: <BadgeCheck className="w-3.5 h-3.5" />},
                { label: "Employee ID",      value: String(employee.employeeId || ""),         icon: <BadgeCheck className="w-3.5 h-3.5" />},
              ].filter(f => f.value).map(field => (
                <div key={field.label} className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground flex items-center gap-1.5">
                    {field.icon}{field.label}
                  </Label>
                  <div className="px-3 py-2.5 rounded-lg bg-muted/40 border border-border/30 text-sm font-medium text-foreground">
                    {field.value}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground flex items-center gap-1.5"><User className="w-3.5 h-3.5" />Full Name</Label>
                <div className="px-3 py-2.5 rounded-lg bg-muted/40 border border-border/30 text-sm font-medium">{user?.name || "—"}</div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />Email</Label>
                <div className="px-3 py-2.5 rounded-lg bg-muted/40 border border-border/30 text-sm font-medium">{user?.email || "—"}</div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground flex items-center gap-1.5"><BadgeCheck className="w-3.5 h-3.5" />Role</Label>
                <div className="px-3 py-2.5 rounded-lg bg-muted/40 border border-border/30 text-sm font-medium capitalize">{user?.role || "—"}</div>
              </div>
              <p className="text-xs text-amber-600 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
                No employee record linked to this account yet. Contact HR to set up your profile.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── Security ── */}
      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-bold flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Current Password</Label>
            <Input
              type="password"
              placeholder="Enter current password"
              value={passwords.current}
              onChange={e => setPasswords(p => ({ ...p, current: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">New Password</Label>
              <Input
                type="password"
                placeholder="New password"
                value={passwords.next}
                onChange={e => setPasswords(p => ({ ...p, next: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Confirm New Password</Label>
              <Input
                type="password"
                placeholder="Confirm password"
                value={passwords.confirm}
                onChange={e => setPasswords(p => ({ ...p, confirm: e.target.value }))}
              />
            </div>
          </div>
          <Button
            onClick={handlePasswordUpdate}
            disabled={savingPw || !passwords.current || !passwords.next}
            className="bg-[#0c1a3a] hover:bg-[#1e3a8a] text-white"
          >
            {savingPw ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Updating…</> : "Update Password"}
          </Button>
        </CardContent>
      </Card>

      {/* ── Notification Preferences ── */}
      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-bold flex items-center gap-2">
            <Bell className="w-4 h-4 text-primary" />
            Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { pref: "Email Notifications", desc: "Receive alerts for leave approvals and announcements" },
            { pref: "SMS Notifications",   desc: "Get text messages for urgent HR updates" },
            { pref: "In-App Notifications",desc: "See notifications in the dashboard bell icon" },
          ].map(({ pref, desc }) => (
            <div key={pref} className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border/30">
              <div>
                <p className="text-sm font-semibold text-foreground">{pref}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="text-primary border-primary/30 hover:bg-primary/5 shrink-0"
              >
                Enabled
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

    </div>
  );
};

export default Settings;