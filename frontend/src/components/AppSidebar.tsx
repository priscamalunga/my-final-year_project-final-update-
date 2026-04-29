// import React from "react";
// import { useAuth } from "@/contexts/AuthContext";
// import { useLocation, useNavigate, Link } from "react-router-dom";
// import {
//   Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
//   SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter, useSidebar,
// } from "@/components/ui/sidebar";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import {
//   LayoutDashboard, Users, CalendarCheck, Briefcase, FileText, Building2, Megaphone,
//   BarChart3, ClipboardCheck, Bell, Star, LogOut, Settings,
// } from "lucide-react";

// const hrMenuItems = [
//   { title: "Dashboard", url: "/", icon: LayoutDashboard },
//   { title: "Employees", url: "/employees", icon: Users },
//   { title: "Attendance", url: "/attendance", icon: CalendarCheck },
//   { title: "Recruitment", url: "/recruitment", icon: Briefcase },
//   { title: "Leave Management", url: "/leaves", icon: FileText },
//   { title: "Branches", url: "/branches", icon: Building2 },
//   { title: "Announcements", url: "/announcements", icon: Megaphone },
//   { title: "Reports", url: "/reports", icon: BarChart3 },
//   { title: "Certificates", url: "/certificates", icon: ClipboardCheck },
//   { title: "Settings", url: "/settings", icon: Settings },
// ];

// const employeeMenuItems = [
//   { title: "Dashboard", url: "/", icon: LayoutDashboard },
//   { title: "My Attendance", url: "/my-attendance", icon: CalendarCheck },
//   { title: "My Leaves", url: "/my-leaves", icon: FileText },
//   { title: "Performance", url: "/my-performance", icon: Star },
//   { title: "Announcements", url: "/notifications", icon: Bell },
//   { title: "Reports", url: "/my-reports", icon: BarChart3 },
// ];

// export function AppSidebar() {
//   const { user, logout } = useAuth();
//   const { state } = useSidebar();
//   const collapsed = state === "collapsed";
//   const location = useLocation();
//   const navigate = useNavigate();

//   const items = user?.role === "admin" ? hrMenuItems : employeeMenuItems;

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <Sidebar collapsible="icon" className="border-r border-sidebar-border">
//       <SidebarHeader className="p-4 border-b border-sidebar-border">
//         {!collapsed && (
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
//               <span className="text-primary-foreground font-display font-bold text-sm">HR</span>
//             </div>
//             <div>
//               <h2 className="font-display font-bold text-sm text-sidebar-foreground">HR Portal</h2>
//               <p className="text-xs text-muted-foreground capitalize">{user?.role} Panel</p>
//             </div>
//           </div>
//         )}
//         {collapsed && (
//           <div className="flex justify-center">
//             <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
//               <span className="text-primary-foreground font-display font-bold text-sm">H</span>
//             </div>
//           </div>
//         )}
//       </SidebarHeader>

//       <SidebarContent className="px-2 py-3">
//         <SidebarGroup>
//           <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
//             {!collapsed && "Menu"}
//           </SidebarGroupLabel>
//           <SidebarGroupContent>
//             <SidebarMenu>
//               {items.map((item) => {
//                 const isActive = location.pathname === item.url;
//                 return (
//                   <SidebarMenuItem key={item.title}>
//                     <SidebarMenuButton asChild>
//                       <Link
//                         to={item.url}
//                         className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
//                           isActive
//                             ? "bg-primary text-primary-foreground shadow-sm"
//                             : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
//                         }`}
//                       >
//                         <item.icon className="w-4 h-4 flex-shrink-0" />
//                         {!collapsed && <span>{item.title}</span>}
//                       </Link>
//                     </SidebarMenuButton>
//                   </SidebarMenuItem>
//                 );
//               })}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>

//       <SidebarFooter className="p-3 border-t border-sidebar-border">
//         {!collapsed ? (
//           <div className="flex items-center gap-3">
//             <Avatar className="w-9 h-9">
//               <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
//                 {user?.name?.charAt(0) || "U"}
//               </AvatarFallback>
//             </Avatar>
//             <div className="flex-1 min-w-0">
//               <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name}</p>
//               <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
//             </div>
//             <Button variant="ghost" size="icon" onClick={handleLogout} className="flex-shrink-0 text-muted-foreground hover:text-destructive">
//               <LogOut className="w-4 h-4" />
//             </Button>
//           </div>
//         ) : (
//           <Button variant="ghost" size="icon" onClick={handleLogout} className="w-full text-muted-foreground hover:text-destructive">
//             <LogOut className="w-4 h-4" />
//           </Button>
//         )}
//       </SidebarFooter>
//     </Sidebar>
//   );
// }
import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter, useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard, Users, CalendarCheck, Briefcase, FileText, Building2, Megaphone,
  BarChart3, ClipboardCheck, Bell, Star, LogOut, Settings,
} from "lucide-react";

const hrMenuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Employees", url: "/employees", icon: Users },
  { title: "Attendance", url: "/attendance", icon: CalendarCheck },
  { title: "Recruitment", url: "/recruitment", icon: Briefcase },
  { title: "Leave Management", url: "/leaves", icon: FileText },
  { title: "Branches", url: "/branches", icon: Building2 },
  { title: "Announcements", url: "/announcements", icon: Megaphone },
  { title: "Reports", url: "/reports", icon: BarChart3 },
  { title: "Certificates", url: "/certificates", icon: ClipboardCheck },
  { title: "Settings", url: "/settings", icon: Settings },
];

const employeeMenuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "My Attendance", url: "/my-attendance", icon: CalendarCheck },
  { title: "My Leaves", url: "/my-leaves", icon: FileText },
  { title: "Performance", url: "/my-performance", icon: Star },
  { title: "Announcements", url: "/notifications", icon: Bell },
  { title: "Reports", url: "/my-reports", icon: BarChart3 },
];

export function AppSidebar() {
  const { user, logout } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const navigate = useNavigate();

  // Debug log
  console.log("📱 Sidebar - User role:", user?.role);
  console.log("📱 Sidebar - Menu items based on role:", user?.role === "admin" ? "HR Menu" : "Employee Menu");

  const items = user?.role === "admin" ? hrMenuItems : employeeMenuItems;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
              <span className="text-primary-foreground font-display font-bold text-sm">HR</span>
            </div>
            <div>
              <h2 className="font-display font-bold text-sm text-sidebar-foreground">HR Portal</h2>
              <p className="text-xs text-muted-foreground capitalize">{user?.role} Panel</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="flex justify-center">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-sm">H</span>
            </div>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
            {!collapsed && "Menu"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link
                        to={item.url}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                          isActive
                            ? "bg-primary text-primary-foreground shadow-sm"
                            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        }`}
                      >
                        <item.icon className="w-4 h-4 flex-shrink-0" />
                        {!collapsed && <span>{item.title}</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 border-t border-sidebar-border">
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <Avatar className="w-9 h-9">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                {user?.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              <p className="text-xs text-primary font-semibold">Role: {user?.role}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="flex-shrink-0 text-muted-foreground hover:text-destructive">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <Avatar className="w-9 h-9 mx-auto">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                {user?.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="w-full text-muted-foreground hover:text-destructive">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}