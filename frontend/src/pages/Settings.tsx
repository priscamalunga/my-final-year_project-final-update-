import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { Settings as SettingsIcon, User, Shield, Bell } from "lucide-react";

const Settings = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <h1 className="text-2xl font-display font-bold text-foreground">Settings</h1>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base font-display flex items-center gap-2"><User className="w-4 h-4" /> Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Full Name</Label><Input defaultValue={user?.name} /></div>
          <div className="space-y-2"><Label>Email</Label><Input defaultValue={user?.email} /></div>
          <div className="space-y-2"><Label>Department</Label><Input defaultValue={user?.department || ""} /></div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base font-display flex items-center gap-2"><Shield className="w-4 h-4" /> Security</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Current Password</Label><Input type="password" /></div>
          <div className="space-y-2"><Label>New Password</Label><Input type="password" /></div>
          <div className="space-y-2"><Label>Confirm Password</Label><Input type="password" /></div>
          <Button>Update Password</Button>
        </CardContent>
      </Card>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base font-display flex items-center gap-2"><Bell className="w-4 h-4" /> Notification Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {["Email Notifications", "SMS Notifications", "In-App Notifications"].map((pref) => (
            <div key={pref} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <span className="text-sm text-foreground">{pref}</span>
              <Button variant="outline" size="sm">Enabled</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
