


import React, { useState, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard, Users, CalendarCheck, Briefcase, FileText,
  Building2, Megaphone, BarChart3, Settings, LogOut,
  ChevronLeft, ChevronRight, DollarSign, ClipboardList,
} from "lucide-react";

const hrMenuItems = [
  { id: "dashboard", title: "Dashboard", url: "/", icon: LayoutDashboard },
  { id: "employees", title: "Employees", url: "/employees", icon: Users },
  { id: "payroll", title: "Payroll", url: "/payroll", icon: DollarSign },
  { id: "attendance", title: "Attendance", url: "/attendance", icon: CalendarCheck },
  { id: "recruitment", title: "Recruitment", url: "/recruitment", icon: Briefcase },
  { id: "leaves", title: "Leave Management", url: "/leaves", icon: FileText },
  { id: "certificates", title: "certificates", url: "/certificates", icon: FileText },
  { id: "branches", title: "Branches", url: "/branches", icon: Building2 },
  { id: "announcements", title: "Announcements", url: "/announcements", icon: Megaphone },
  { id: "reports", title: "Reports", url: "/reports", icon: BarChart3 },
  { id: "settings", title: "Settings", url: "/settings", icon: Settings },
];

const employeeMenuItems = [
  { id: "dashboard", title: "Dashboard", url: "/my-dashboard", icon: LayoutDashboard },
  { id: "my-attendance", title: "My Attendance", url: "/my-attendance", icon: CalendarCheck },
  { id: "my-leaves", title: "My Leaves", url: "/my-leaves", icon: FileText },
  { id: "my-reports", title: "My Reports", url: "/my-reports", icon: ClipboardList },
  { id: "performance", title: "Performance", url: "/my-performance", icon: BarChart3 },
];

export function AppSidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem("goodfood_sidebar_collapsed") === "true";
    } catch {
      return false;
    }
  });

  const toggleCollapsed = useCallback(() => {
    setCollapsed(prev => {
      const next = !prev;
      try {
        localStorage.setItem("goodfood_sidebar_collapsed", String(next));
      } catch {}
      return next;
    });
  }, []);

  const isAdmin = user?.role === "admin";
  const menuItems = isAdmin ? hrMenuItems : employeeMenuItems;

  const handleLogout = () => {
    logout();
    navigate("/homepage");
  };

  const isActive = (url: string) => {
    if (url === "/") return location.pathname === "/";
    return location.pathname.startsWith(url);
  };

  return (
    <aside
      className={`flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 flex-shrink-0 ${
        collapsed ? "w-[64px]" : "w-64"
      }`}
    >
      {/* Collapse Button */}
      <div className="flex justify-center py-3 border-b border-sidebar-border">
        <button
          type="button"
          onClick={toggleCollapsed}
          className="p-2 rounded-lg hover:bg-sidebar-accent transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto hide-scrollbar py-2 px-2 space-y-1">
        {menuItems.map((item) => {
          const active = isActive(item.url);
          return (
            <Link
              key={item.id}
              to={item.url}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {!collapsed && <span>{item.title}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 w-full px-3 py-2 text-red-600 hover:bg-red-50 rounded-xl text-sm font-medium transition-colors"
        >
          <LogOut className="w-4 h-4" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}