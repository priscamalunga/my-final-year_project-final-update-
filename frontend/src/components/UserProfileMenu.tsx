import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import employeeService, { Employee } from "@/services/employeeService";
import { formatEmployeeName } from "@/components/dashboard/dashboardUi";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Settings, LogOut, User, Mail, Building2, ChevronDown } from "lucide-react";

const DARK_BLUE = "#0c1a3a";

const UserProfileMenu: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    if (!user?.email) return;
    employeeService
      .getAllEmployees()
      .then(all => {
        const matched = all.find(
          e => e.email?.toLowerCase() === user.email?.toLowerCase(),
        );
        setEmployee(matched ?? null);
      })
      .catch(() => setEmployee(null));
  }, [user?.email]);

  const displayName = employee
    ? formatEmployeeName(employee.firstName, employee.lastName)
    : user?.name || "User";

  const avatarSrc = employee?.profilePicture
    ? employee.profilePicture.startsWith("data:")
      ? employee.profilePicture
      : `data:image/jpeg;base64,${employee.profilePicture}`
    : null;

  const roleLabel =
    user?.role === "admin"
      ? "Admin"
      : user?.role === "employee"
        ? "Employee"
        : user?.role ?? "Staff";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <Avatar className="h-7 w-7">
            {avatarSrc && <AvatarImage src={avatarSrc} alt={displayName} />}
            <AvatarFallback
              className="text-[10px] font-bold text-white"
              style={{ background: DARK_BLUE }}
            >
              {displayName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="hidden sm:block text-left leading-tight max-w-[100px]">
            <p className="text-[11px] font-semibold text-gray-800 truncate">
              {displayName.split(" ")[0]}
            </p>
            <p className="text-[9px] text-gray-400 capitalize truncate">{roleLabel}</p>
          </div>
          <ChevronDown className="w-3 h-3 text-gray-400 hidden sm:block shrink-0" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-72 p-0">
        <div className="px-4 py-3 text-white rounded-t-md" style={{ background: DARK_BLUE }}>
          <div className="flex items-center gap-3">
            <Avatar className="h-11 w-11 ring-2 ring-white/30">
              {avatarSrc && <AvatarImage src={avatarSrc} className="object-cover" />}
              <AvatarFallback className="bg-white/20 text-white font-bold">
                {displayName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-sm truncate">{displayName}</p>
              <p className="text-[11px] text-white/70 capitalize">{roleLabel}</p>
            </div>
          </div>
        </div>

        <div className="px-4 py-3 space-y-2 text-sm">
          {user?.email && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate text-xs">{user.email}</span>
            </div>
          )}
          {(employee?.department || employee?.jobTitle) && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Building2 className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate text-xs">
                {[employee?.jobTitle, employee?.department].filter(Boolean).join(" · ")}
              </span>
            </div>
          )}
          {employee?.employeeId && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="w-3.5 h-3.5 shrink-0" />
              <span className="text-xs">ID: {employee.employeeId}</span>
            </div>
          )}
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          className="cursor-pointer gap-2 mx-1"
          onClick={() => navigate("/settings")}
        >
          <Settings className="w-4 h-4" />
          Profile &amp; Settings
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          className="cursor-pointer gap-2 text-red-600 focus:text-red-600 mx-1 mb-1"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserProfileMenu;
