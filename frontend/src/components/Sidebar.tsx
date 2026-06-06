// // // // // // // // // // // src/components/Sidebar.tsx
// // // // // // // // // // import React from 'react';
// // // // // // // // // // import { NavLink, useNavigate } from 'react-router-dom';
// // // // // // // // // // import { useAuth } from '@/contexts/AuthContext';
// // // // // // // // // // import {
// // // // // // // // // //   LayoutDashboard,
// // // // // // // // // //   Users,
// // // // // // // // // //   CalendarDays,
// // // // // // // // // //   FileText,
// // // // // // // // // //   Clock,
// // // // // // // // // //   LogOut,
// // // // // // // // // //   User,
// // // // // // // // // //   Award,
// // // // // // // // // //   Building2,
// // // // // // // // // // } from 'lucide-react';
// // // // // // // // // // import { Button } from '@/components/ui/button';

// // // // // // // // // // const Sidebar = () => {
// // // // // // // // // //   const { user, logout } = useAuth();
// // // // // // // // // //   const navigate = useNavigate();
// // // // // // // // // //   const isAdmin = user?.role === 'admin' || user?.roles?.includes('HR') || user?.roles?.includes('ADMIN');

// // // // // // // // // //   const handleLogout = () => {
// // // // // // // // // //     logout();
// // // // // // // // // //     navigate('/login');
// // // // // // // // // //   };

// // // // // // // // // //   const adminNavItems = [
// // // // // // // // // //     { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
// // // // // // // // // //     { path: '/employees', icon: Users, label: 'Employees' },
// // // // // // // // // //     { path: '/leaves', icon: CalendarDays, label: 'Leave Management' },
// // // // // // // // // //     { path: '/certificates', icon: FileText, label: 'Certificates' },
// // // // // // // // // //   ];

// // // // // // // // // //   const employeeNavItems = [
// // // // // // // // // //     { path: '/my-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
// // // // // // // // // //     { path: '/my-attendance', icon: Clock, label: 'My Attendance' },
// // // // // // // // // //     { path: '/my-leaves', icon: CalendarDays, label: 'My Leaves' },
// // // // // // // // // //     { path: '/my-performance', icon: Award, label: 'My Performance' },
// // // // // // // // // //   ];

// // // // // // // // // //   const navItems = isAdmin ? adminNavItems : employeeNavItems;
  
// // // // // // // // // //   // Get user display name
// // // // // // // // // //   const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
// // // // // // // // // //   const userRole = isAdmin ? 'HR Admin' : 'Employee';

// // // // // // // // // //   return (
// // // // // // // // // //     <aside className="w-64 bg-card border-r border-border flex flex-col">
// // // // // // // // // //       <div className="p-6 border-b border-border">
// // // // // // // // // //         <div className="flex items-center gap-2">
// // // // // // // // // //           <Building2 className="w-6 h-6 text-primary" />
// // // // // // // // // //           <h1 className="text-xl font-display font-bold text-foreground">
// // // // // // // // // //             {isAdmin ? 'HR Portal' : 'Employee Portal'}
// // // // // // // // // //           </h1>
// // // // // // // // // //         </div>
// // // // // // // // // //         <p className="text-xs text-muted-foreground mt-2">
// // // // // // // // // //           Logged in as <span className="font-medium">{userRole}</span>
// // // // // // // // // //         </p>
// // // // // // // // // //       </div>

// // // // // // // // // //       <nav className="flex-1 p-4 space-y-1">
// // // // // // // // // //         {navItems.map((item) => (
// // // // // // // // // //           <NavLink
// // // // // // // // // //             key={item.path}
// // // // // // // // // //             to={item.path}
// // // // // // // // // //             className={({ isActive }) =>
// // // // // // // // // //               `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
// // // // // // // // // //                 isActive
// // // // // // // // // //                   ? 'bg-primary text-primary-foreground'
// // // // // // // // // //                   : 'text-muted-foreground hover:bg-muted hover:text-foreground'
// // // // // // // // // //               }`
// // // // // // // // // //             }
// // // // // // // // // //           >
// // // // // // // // // //             <item.icon className="w-4 h-4" />
// // // // // // // // // //             {item.label}
// // // // // // // // // //           </NavLink>
// // // // // // // // // //         ))}
// // // // // // // // // //       </nav>

// // // // // // // // // //       <div className="p-4 border-t border-border">
// // // // // // // // // //         <div className="flex items-center gap-3 mb-4">
// // // // // // // // // //           <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
// // // // // // // // // //             <User className="w-4 h-4 text-primary" />
// // // // // // // // // //           </div>
// // // // // // // // // //           <div className="flex-1 min-w-0">
// // // // // // // // // //             <p className="text-sm font-medium text-foreground truncate">
// // // // // // // // // //               {displayName}
// // // // // // // // // //             </p>
// // // // // // // // // //             <p className="text-xs text-muted-foreground truncate">
// // // // // // // // // //               {user?.email}
// // // // // // // // // //             </p>
// // // // // // // // // //           </div>
// // // // // // // // // //         </div>
// // // // // // // // // //         <Button variant="outline" className="w-full" onClick={handleLogout}>
// // // // // // // // // //           <LogOut className="w-4 h-4 mr-2" />
// // // // // // // // // //           Logout
// // // // // // // // // //         </Button>
// // // // // // // // // //       </div>
// // // // // // // // // //     </aside>
// // // // // // // // // //   );
// // // // // // // // // // };

// // // // // // // // // // export default Sidebar;


// // // // // // // // // // src/components/Sidebar.tsx
// // // // // // // // // import React from 'react';
// // // // // // // // // import { NavLink, useNavigate } from 'react-router-dom';
// // // // // // // // // import { useAuth } from '@/contexts/AuthContext';
// // // // // // // // // import {
// // // // // // // // //   LayoutDashboard,
// // // // // // // // //   Users,
// // // // // // // // //   CalendarDays,
// // // // // // // // //   FileText,
// // // // // // // // //   Clock,
// // // // // // // // //   LogOut,
// // // // // // // // //   User,
// // // // // // // // //   Award,
// // // // // // // // //   Building2,
// // // // // // // // //   Briefcase,
// // // // // // // // //   Bell,
// // // // // // // // //   FileBarChart,
// // // // // // // // //   Settings,
// // // // // // // // //   Megaphone,
// // // // // // // // //   GitBranch,
// // // // // // // // // } from 'lucide-react';
// // // // // // // // // import { Button } from '@/components/ui/button';

// // // // // // // // // const Sidebar = () => {
// // // // // // // // //   const { user, logout } = useAuth();
// // // // // // // // //   const navigate = useNavigate();
// // // // // // // // //   const isAdmin = user?.role === 'admin' || user?.roles?.includes('HR') || user?.roles?.includes('ADMIN');

// // // // // // // // //   const handleLogout = () => {
// // // // // // // // //     logout();
// // // // // // // // //     navigate('/login');
// // // // // // // // //   };

// // // // // // // // //   const adminNavItems = [
// // // // // // // // //     { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
// // // // // // // // //     { path: '/employees', icon: Users, label: 'Employees' },
// // // // // // // // //     { path: '/leaves', icon: CalendarDays, label: 'Leave Management' },
// // // // // // // // //     { path: '/attendance', icon: Clock, label: 'Attendance' },
// // // // // // // // //     { path: '/certificates', icon: FileText, label: 'Certificates' },
// // // // // // // // //     { path: '/recruitment', icon: Briefcase, label: 'Recruitment' },
// // // // // // // // //     { path: '/announcements', icon: Megaphone, label: 'Announcements' },
// // // // // // // // //     { path: '/branches', icon: GitBranch, label: 'Branches' },
// // // // // // // // //     { path: '/reports', icon: FileBarChart, label: 'Reports' },
// // // // // // // // //     { path: '/settings', icon: Settings, label: 'Settings' },
// // // // // // // // //   ];

// // // // // // // // //   const employeeNavItems = [
// // // // // // // // //     { path: '/my-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
// // // // // // // // //     { path: '/my-attendance', icon: Clock, label: 'My Attendance' },
// // // // // // // // //     { path: '/my-leaves', icon: CalendarDays, label: 'My Leaves' },
// // // // // // // // //     { path: '/my-performance', icon: Award, label: 'My Performance' },
// // // // // // // // //     { path: '/my-reports', icon: FileBarChart, label: 'My Reports' },
// // // // // // // // //   ];

// // // // // // // // //   const navItems = isAdmin ? adminNavItems : employeeNavItems;
  
// // // // // // // // //   const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
// // // // // // // // //   const userRole = isAdmin ? 'HR Administrator' : 'Employee';

// // // // // // // // //   return (
// // // // // // // // //     <aside className="w-64 bg-card border-r border-border flex flex-col">
// // // // // // // // //       <div className="p-6 border-b border-border">
// // // // // // // // //         <div className="flex items-center gap-2">
// // // // // // // // //           <Building2 className="w-6 h-6 text-primary" />
// // // // // // // // //           <h1 className="text-xl font-display font-bold text-foreground">
// // // // // // // // //             {isAdmin ? 'HR Portal' : 'Employee Portal'}
// // // // // // // // //           </h1>
// // // // // // // // //         </div>
// // // // // // // // //         <p className="text-xs text-muted-foreground mt-2">
// // // // // // // // //           Logged in as <span className="font-medium">{userRole}</span>
// // // // // // // // //         </p>
// // // // // // // // //       </div>

// // // // // // // // //       <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
// // // // // // // // //         {navItems.map((item) => (
// // // // // // // // //           <NavLink
// // // // // // // // //             key={item.path}
// // // // // // // // //             to={item.path}
// // // // // // // // //             className={({ isActive }) =>
// // // // // // // // //               `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
// // // // // // // // //                 isActive
// // // // // // // // //                   ? 'bg-primary text-primary-foreground'
// // // // // // // // //                   : 'text-muted-foreground hover:bg-muted hover:text-foreground'
// // // // // // // // //               }`
// // // // // // // // //             }
// // // // // // // // //           >
// // // // // // // // //             <item.icon className="w-4 h-4" />
// // // // // // // // //             {item.label}
// // // // // // // // //           </NavLink>
// // // // // // // // //         ))}
// // // // // // // // //       </nav>

// // // // // // // // //       <div className="p-4 border-t border-border">
// // // // // // // // //         <div className="flex items-center gap-3 mb-4">
// // // // // // // // //           <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
// // // // // // // // //             <User className="w-4 h-4 text-primary" />
// // // // // // // // //           </div>
// // // // // // // // //           <div className="flex-1 min-w-0">
// // // // // // // // //             <p className="text-sm font-medium text-foreground truncate">
// // // // // // // // //               {displayName}
// // // // // // // // //             </p>
// // // // // // // // //             <p className="text-xs text-muted-foreground truncate">
// // // // // // // // //               {user?.email}
// // // // // // // // //             </p>
// // // // // // // // //           </div>
// // // // // // // // //         </div>
// // // // // // // // //         <Button variant="outline" className="w-full" onClick={handleLogout}>
// // // // // // // // //           <LogOut className="w-4 h-4 mr-2" />
// // // // // // // // //           Logout
// // // // // // // // //         </Button>
// // // // // // // // //       </div>
// // // // // // // // //     </aside>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default Sidebar;


// // // // // // // // // src/components/Sidebar.tsx
// // // // // // // // import React from 'react';
// // // // // // // // import { NavLink, useNavigate } from 'react-router-dom';
// // // // // // // // import { useAuth } from '@/contexts/AuthContext';
// // // // // // // // import {
// // // // // // // //   LayoutDashboard,
// // // // // // // //   Users,
// // // // // // // //   CalendarDays,
// // // // // // // //   FileText,
// // // // // // // //   Clock,
// // // // // // // //   LogOut,
// // // // // // // //   User,
// // // // // // // //   Award,
// // // // // // // //   Building2,
// // // // // // // //   Briefcase,
// // // // // // // //   Bell,
// // // // // // // //   FileBarChart,
// // // // // // // //   Settings,
// // // // // // // //   Megaphone,
// // // // // // // //   GitBranch,
// // // // // // // // } from 'lucide-react';
// // // // // // // // import { Button } from '@/components/ui/button';

// // // // // // // // const Sidebar = () => {
// // // // // // // //   const { user, logout } = useAuth();
// // // // // // // //   const navigate = useNavigate();
// // // // // // // //   const isAdmin = user?.role === 'admin' || user?.roles?.includes('HR') || user?.roles?.includes('ADMIN');

// // // // // // // //   const handleLogout = () => {
// // // // // // // //     logout();
// // // // // // // //     navigate('/login');
// // // // // // // //   };

// // // // // // // //   const adminNavItems = [
// // // // // // // //     { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
// // // // // // // //     { path: '/employees', icon: Users, label: 'Employees' },
// // // // // // // //     { path: '/leaves', icon: CalendarDays, label: 'Leave Management' },
// // // // // // // //     { path: '/attendance', icon: Clock, label: 'Attendance' },
// // // // // // // //     { path: '/certificates', icon: FileText, label: 'Certificates' },
// // // // // // // //     { path: '/recruitment', icon: Briefcase, label: 'Recruitment' },
// // // // // // // //     { path: '/announcements', icon: Megaphone, label: 'Announcements' },
// // // // // // // //     { path: '/branches', icon: GitBranch, label: 'Branches' },
// // // // // // // //     { path: '/reports', icon: FileBarChart, label: 'Reports' },
// // // // // // // //     { path: '/settings', icon: Settings, label: 'Settings' },
// // // // // // // //   ];

// // // // // // // //   const employeeNavItems = [
// // // // // // // //     { path: '/my-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
// // // // // // // //     { path: '/my-attendance', icon: Clock, label: 'My Attendance' },
// // // // // // // //     { path: '/my-leaves', icon: CalendarDays, label: 'My Leaves' },
// // // // // // // //     { path: '/my-performance', icon: Award, label: 'My Performance' },
// // // // // // // //     { path: '/my-reports', icon: FileBarChart, label: 'My Reports' },
// // // // // // // //   ];

// // // // // // // //   const navItems = isAdmin ? adminNavItems : employeeNavItems;
  
// // // // // // // //   const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
// // // // // // // //   const userRole = isAdmin ? 'HR Administrator' : 'Employee';

// // // // // // // //   return (
// // // // // // // //     <aside className="w-64 bg-card border-r border-border flex flex-col h-screen">
// // // // // // // //       <div className="p-6 border-b border-border flex-shrink-0">
// // // // // // // //         <div className="flex items-center gap-2">
// // // // // // // //           <Building2 className="w-6 h-6 text-primary" />
// // // // // // // //           <h1 className="text-xl font-display font-bold text-foreground">
// // // // // // // //             {isAdmin ? 'HR Portal' : 'Employee Portal'}
// // // // // // // //           </h1>
// // // // // // // //         </div>
// // // // // // // //         <p className="text-xs text-muted-foreground mt-2">
// // // // // // // //           Logged in as <span className="font-medium">{userRole}</span>
// // // // // // // //         </p>
// // // // // // // //       </div>

// // // // // // // //       {/* Navigation - no scrollbar */}
// // // // // // // //       <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-none">
// // // // // // // //         {navItems.map((item) => (
// // // // // // // //           <NavLink
// // // // // // // //             key={item.path}
// // // // // // // //             to={item.path}
// // // // // // // //             className={({ isActive }) =>
// // // // // // // //               `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
// // // // // // // //                 isActive
// // // // // // // //                   ? 'bg-primary text-primary-foreground'
// // // // // // // //                   : 'text-muted-foreground hover:bg-muted hover:text-foreground'
// // // // // // // //               }`
// // // // // // // //             }
// // // // // // // //           >
// // // // // // // //             <item.icon className="w-4 h-4" />
// // // // // // // //             {item.label}
// // // // // // // //           </NavLink>
// // // // // // // //         ))}
// // // // // // // //       </nav>

// // // // // // // //       <div className="p-4 border-t border-border flex-shrink-0">
// // // // // // // //         <div className="flex items-center gap-3 mb-4">
// // // // // // // //           <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
// // // // // // // //             <User className="w-4 h-4 text-primary" />
// // // // // // // //           </div>
// // // // // // // //           <div className="flex-1 min-w-0">
// // // // // // // //             <p className="text-sm font-medium text-foreground truncate">
// // // // // // // //               {displayName}
// // // // // // // //             </p>
// // // // // // // //             <p className="text-xs text-muted-foreground truncate">
// // // // // // // //               {user?.email}
// // // // // // // //             </p>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //         <Button variant="outline" className="w-full" onClick={handleLogout}>
// // // // // // // //           <LogOut className="w-4 h-4 mr-2" />
// // // // // // // //           Logout
// // // // // // // //         </Button>
// // // // // // // //       </div>
// // // // // // // //     </aside>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default Sidebar;



// // // // // // // // src/components/Sidebar.tsx
// // // // // // // import React from 'react';
// // // // // // // import { NavLink, useNavigate } from 'react-router-dom';
// // // // // // // import { useAuth } from '@/contexts/AuthContext';
// // // // // // // import {
// // // // // // //   LayoutDashboard, Users, CalendarDays, FileText, Clock,
// // // // // // //   LogOut, User, Award, Building2, Briefcase, Bell,
// // // // // // //   FileBarChart, Settings, Megaphone, GitBranch,
// // // // // // // } from 'lucide-react';
// // // // // // // import { Button } from '@/components/ui/button';

// // // // // // // const Sidebar = () => {
// // // // // // //   const { user, logout } = useAuth();
// // // // // // //   const navigate = useNavigate();
// // // // // // //   const isAdmin = user?.role === 'admin' || user?.roles?.includes('HR') || user?.roles?.includes('ADMIN');

// // // // // // //   const handleLogout = () => {
// // // // // // //     logout();
// // // // // // //     navigate('/login');
// // // // // // //   };

// // // // // // //   const adminNavItems = [
// // // // // // //     { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
// // // // // // //     { path: '/employees', icon: Users, label: 'Employees' },
// // // // // // //     { path: '/leaves', icon: CalendarDays, label: 'Leave Management' },
// // // // // // //     { path: '/attendance', icon: Clock, label: 'Attendance' },
// // // // // // //     { path: '/certificates', icon: FileText, label: 'Certificates' },
// // // // // // //     { path: '/recruitment', icon: Briefcase, label: 'Recruitment' },
// // // // // // //     { path: '/announcements', icon: Megaphone, label: 'Announcements' },
// // // // // // //     { path: '/branches', icon: GitBranch, label: 'Branches' },
// // // // // // //     { path: '/reports', icon: FileBarChart, label: 'Reports' },
// // // // // // //     { path: '/settings', icon: Settings, label: 'Settings' },
// // // // // // //   ];

// // // // // // //   const employeeNavItems = [
// // // // // // //     { path: '/my-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
// // // // // // //     { path: '/my-attendance', icon: Clock, label: 'My Attendance' },
// // // // // // //     { path: '/my-leaves', icon: CalendarDays, label: 'My Leaves' },
// // // // // // //     { path: '/my-performance', icon: Award, label: 'My Performance' },
// // // // // // //     { path: '/my-reports', icon: FileBarChart, label: 'My Reports' },
// // // // // // //   ];

// // // // // // //   const navItems = isAdmin ? adminNavItems : employeeNavItems;
// // // // // // //   const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
// // // // // // //   const userRole = isAdmin ? 'HR Administrator' : 'Employee';

// // // // // // //   return (
// // // // // // //     <aside className="w-64 bg-card border-r border-border flex flex-col h-screen">
// // // // // // //       {/* Logo */}
// // // // // // //       <div className="p-6 border-b border-border flex-shrink-0">
// // // // // // //         <div className="flex items-center gap-3">
// // // // // // //           <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
// // // // // // //             <Building2 className="w-4 h-4 text-primary-foreground" />
// // // // // // //           </div>
// // // // // // //           <div>
// // // // // // //             <h1 className="text-base font-display font-bold text-foreground leading-tight">
// // // // // // //               {isAdmin ? 'RITCOltd' : 'Employee Portal'}
// // // // // // //             </h1>
// // // // // // //             <p className="text-xs text-muted-foreground">
// // // // // // //               {userRole}
// // // // // // //             </p>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       {/* Navigation — scrollbar hidden via inline style */}
// // // // // // //       <nav
// // // // // // //         className="flex-1 p-3 space-y-0.5 overflow-y-auto"
// // // // // // //         style={{
// // // // // // //           scrollbarWidth: 'none',        /* Firefox */
// // // // // // //           msOverflowStyle: 'none',       /* IE/Edge */
// // // // // // //         }}
// // // // // // //       >
// // // // // // //         <style>{`nav::-webkit-scrollbar { display: none; }`}</style>
// // // // // // //         {navItems.map((item) => (
// // // // // // //           <NavLink
// // // // // // //             key={item.path}
// // // // // // //             to={item.path}
// // // // // // //             className={({ isActive }) =>
// // // // // // //               `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
// // // // // // //                 isActive
// // // // // // //                   ? 'bg-primary text-primary-foreground shadow-sm'
// // // // // // //                   : 'text-muted-foreground hover:bg-muted hover:text-foreground'
// // // // // // //               }`
// // // // // // //             }
// // // // // // //           >
// // // // // // //             <item.icon className="w-4 h-4 flex-shrink-0" />
// // // // // // //             <span className="truncate">{item.label}</span>
// // // // // // //           </NavLink>
// // // // // // //         ))}
// // // // // // //       </nav>

// // // // // // //       {/* User footer */}
// // // // // // //       <div className="p-4 border-t border-border flex-shrink-0">
// // // // // // //         <div className="flex items-center gap-3 mb-3">
// // // // // // //           <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
// // // // // // //             <User className="w-4 h-4 text-primary" />
// // // // // // //           </div>
// // // // // // //           <div className="flex-1 min-w-0">
// // // // // // //             <p className="text-sm font-medium text-foreground truncate">{displayName}</p>
// // // // // // //             <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //         <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
// // // // // // //           <LogOut className="w-3.5 h-3.5 mr-2" />
// // // // // // //           Logout
// // // // // // //         </Button>
// // // // // // //       </div>
// // // // // // //     </aside>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default Sidebar;


// // // // // // // src/components/Sidebar.tsx
// // // // // // import React, { useState, useCallback } from 'react';
// // // // // // import { NavLink, useNavigate } from 'react-router-dom';
// // // // // // import { useAuth } from '@/contexts/AuthContext';
// // // // // // import {
// // // // // //   LayoutDashboard, Users, CalendarDays, FileText, Clock,
// // // // // //   LogOut, User, Award, Building2, Briefcase, Bell,
// // // // // //   FileBarChart, Settings, Megaphone, GitBranch, Pin, PinOff,
// // // // // // } from 'lucide-react';
// // // // // // import { Button } from '@/components/ui/button';

// // // // // // // ─── Nav items with IDs ───────────────────────────────────────────────────────
// // // // // // const adminNavItems = [
// // // // // //   { id: 'dashboard',     path: '/',              icon: LayoutDashboard, label: 'Dashboard'       },
// // // // // //   { id: 'employees',     path: '/employees',     icon: Users,           label: 'Employees'       },
// // // // // //   { id: 'leaves',        path: '/leaves',        icon: CalendarDays,    label: 'Leave Management'},
// // // // // //   { id: 'attendance',    path: '/attendance',    icon: Clock,           label: 'Attendance'      },
// // // // // //   { id: 'certificates',  path: '/certificates',  icon: FileText,        label: 'Certificates'    },
// // // // // //   { id: 'recruitment',   path: '/recruitment',   icon: Briefcase,       label: 'Recruitment'     },
// // // // // //   { id: 'announcements', path: '/announcements', icon: Megaphone,       label: 'Announcements'   },
// // // // // //   { id: 'branches',      path: '/branches',      icon: GitBranch,       label: 'Branches'        },
// // // // // //   { id: 'reports',       path: '/reports',       icon: FileBarChart,    label: 'Reports'         },
// // // // // //   { id: 'settings',      path: '/settings',      icon: Settings,        label: 'Settings'        },
// // // // // // ];

// // // // // // const employeeNavItems = [
// // // // // //   { id: 'my-dashboard',   path: '/my-dashboard',   icon: LayoutDashboard, label: 'My Dashboard'  },
// // // // // //   { id: 'my-attendance',  path: '/my-attendance',  icon: Clock,           label: 'My Attendance' },
// // // // // //   { id: 'my-leaves',      path: '/my-leaves',      icon: CalendarDays,    label: 'My Leaves'     },
// // // // // //   { id: 'my-performance', path: '/my-performance', icon: Award,           label: 'My Performance'},
// // // // // //   { id: 'my-reports',     path: '/my-reports',     icon: FileBarChart,    label: 'My Reports'    },
// // // // // // ];

// // // // // // const PINNED_NAV_KEY = 'ritco_pinned_sidebar';

// // // // // // // ─── Single nav row ───────────────────────────────────────────────────────────
// // // // // // interface NavItemProps {
// // // // // //   item: { id: string; path: string; icon: React.ElementType; label: string };
// // // // // //   isPinned: boolean;
// // // // // //   onTogglePin: (id: string) => void;
// // // // // // }

// // // // // // const NavItem: React.FC<NavItemProps> = ({ item, isPinned, onTogglePin }) => {
// // // // // //   const [hovered, setHovered] = useState(false);

// // // // // //   return (
// // // // // //     <div
// // // // // //       className="relative group"
// // // // // //       onMouseEnter={() => setHovered(true)}
// // // // // //       onMouseLeave={() => setHovered(false)}
// // // // // //     >
// // // // // //       <NavLink
// // // // // //         to={item.path}
// // // // // //         end={item.path === '/'}
// // // // // //         className={({ isActive }) =>
// // // // // //           `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 pr-8 ${
// // // // // //             isActive
// // // // // //               ? 'bg-primary text-primary-foreground shadow-sm'
// // // // // //               : 'text-muted-foreground hover:bg-muted hover:text-foreground'
// // // // // //           }`
// // // // // //         }
// // // // // //       >
// // // // // //         <item.icon className="w-4 h-4 flex-shrink-0" />
// // // // // //         <span className="truncate">{item.label}</span>
// // // // // //       </NavLink>

// // // // // //       {/* Pin / Unpin button — appears on hover */}
// // // // // //       {hovered && (
// // // // // //         <button
// // // // // //           onClick={(e) => { e.preventDefault(); e.stopPropagation(); onTogglePin(item.id); }}
// // // // // //           title={isPinned ? 'Unpin' : 'Pin to top'}
// // // // // //           className={`absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md flex items-center justify-center transition-all z-10 ${
// // // // // //             isPinned
// // // // // //               ? 'bg-rose-100 text-rose-500 hover:bg-rose-200 dark:bg-rose-900/30 dark:text-rose-400'
// // // // // //               : 'bg-muted text-muted-foreground hover:bg-teal-100 hover:text-teal-600 dark:hover:bg-teal-900/30 dark:hover:text-teal-400'
// // // // // //           }`}
// // // // // //         >
// // // // // //           {isPinned ? <PinOff className="w-3 h-3" /> : <Pin className="w-3 h-3" />}
// // // // // //         </button>
// // // // // //       )}
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // // ─── Sidebar ──────────────────────────────────────────────────────────────────
// // // // // // const Sidebar = () => {
// // // // // //   const { user, logout } = useAuth();
// // // // // //   const navigate = useNavigate();
// // // // // //   const isAdmin = user?.role === 'admin' || user?.roles?.includes('HR') || user?.roles?.includes('ADMIN');

// // // // // //   const allItems = isAdmin ? adminNavItems : employeeNavItems;
// // // // // //   const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
// // // // // //   const userRole = isAdmin ? 'HR Administrator' : 'Employee';

// // // // // //   // ── Pinned state ────────────────────────────────────────────────────────────
// // // // // //   const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
// // // // // //     try {
// // // // // //       const stored = localStorage.getItem(PINNED_NAV_KEY);
// // // // // //       return stored ? JSON.parse(stored) : [];
// // // // // //     } catch { return []; }
// // // // // //   });

// // // // // //   const handleTogglePin = useCallback((id: string) => {
// // // // // //     setPinnedIds(prev => {
// // // // // //       const next = prev.includes(id)
// // // // // //         ? prev.filter(p => p !== id)
// // // // // //         : [...prev, id];
// // // // // //       try { localStorage.setItem(PINNED_NAV_KEY, JSON.stringify(next)); } catch {}
// // // // // //       return next;
// // // // // //     });
// // // // // //   }, []);

// // // // // //   // Pinned items (preserve pin order) + rest
// // // // // //   const pinnedItems   = pinnedIds.map(id => allItems.find(i => i.id === id)).filter(Boolean) as typeof allItems;
// // // // // //   const unpinnedItems = allItems.filter(i => !pinnedIds.includes(i.id));

// // // // // //   const handleLogout = () => { logout(); navigate('/login'); };

// // // // // //   return (
// // // // // //     <aside className="w-64 bg-card border-r border-border flex flex-col h-screen">

// // // // // //       {/* ── Logo ─────────────────────────────────────────────────────────────── */}
// // // // // //       <div className="p-6 border-b border-border flex-shrink-0">
// // // // // //         <div className="flex items-center gap-3">
// // // // // //           <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
// // // // // //             <Building2 className="w-4 h-4 text-primary-foreground" />
// // // // // //           </div>
// // // // // //           <div>
// // // // // //             <h1 className="text-base font-bold text-foreground leading-tight">
// // // // // //               {isAdmin ? 'RITCOltd' : 'Employee Portal'}
// // // // // //             </h1>
// // // // // //             <p className="text-xs text-muted-foreground">{userRole}</p>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       {/* ── Navigation ───────────────────────────────────────────────────────── */}
// // // // // //       <nav
// // // // // //         className="flex-1 p-3 overflow-y-auto space-y-0.5"
// // // // // //         style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
// // // // // //       >
// // // // // //         <style>{`nav::-webkit-scrollbar { display: none; }`}</style>

// // // // // //         {/* Pinned section */}
// // // // // //         {pinnedItems.length > 0 && (
// // // // // //           <>
// // // // // //             <p className="px-2 pt-1 pb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
// // // // // //               <Pin className="w-2.5 h-2.5" /> Pinned
// // // // // //             </p>
// // // // // //             {pinnedItems.map(item => (
// // // // // //               <NavItem
// // // // // //                 key={item.id}
// // // // // //                 item={item}
// // // // // //                 isPinned={true}
// // // // // //                 onTogglePin={handleTogglePin}
// // // // // //               />
// // // // // //             ))}
// // // // // //             <div className="border-t border-border/50 my-2" />
// // // // // //             <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
// // // // // //               All Pages
// // // // // //             </p>
// // // // // //           </>
// // // // // //         )}

// // // // // //         {/* Unpinned items */}
// // // // // //         {unpinnedItems.map(item => (
// // // // // //           <NavItem
// // // // // //             key={item.id}
// // // // // //             item={item}
// // // // // //             isPinned={false}
// // // // // //             onTogglePin={handleTogglePin}
// // // // // //           />
// // // // // //         ))}
// // // // // //       </nav>

// // // // // //       {/* ── User footer ───────────────────────────────────────────────────────── */}
// // // // // //       <div className="p-4 border-t border-border flex-shrink-0">
// // // // // //         <div className="flex items-center gap-3 mb-3">
// // // // // //           <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
// // // // // //             <User className="w-4 h-4 text-primary" />
// // // // // //           </div>
// // // // // //           <div className="flex-1 min-w-0">
// // // // // //             <p className="text-sm font-medium text-foreground truncate">{displayName}</p>
// // // // // //             <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //         <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
// // // // // //           <LogOut className="w-3.5 h-3.5 mr-2" />
// // // // // //           Logout
// // // // // //         </Button>
// // // // // //       </div>

// // // // // //     </aside>
// // // // // //   );
// // // // // // };

// // // // // // export default Sidebar;


// // // // // // src/components/Sidebar.tsx
// // // // // import React, { useState } from 'react';
// // // // // import { NavLink, useNavigate } from 'react-router-dom';
// // // // // import { useAuth } from '@/contexts/AuthContext';
// // // // // import {
// // // // //   LayoutDashboard, Users, CalendarDays, FileText, Clock,
// // // // //   LogOut, User, Award, Building2, Briefcase,
// // // // //   FileBarChart, Settings, Megaphone, GitBranch, Pin,
// // // // // } from 'lucide-react';
// // // // // import { Button } from '@/components/ui/button';

// // // // // // ─── Nav sections ─────────────────────────────────────────────────────────────
// // // // // const adminSections = [
// // // // //   {
// // // // //     label: 'Overview',
// // // // //     items: [
// // // // //       { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     label: 'Management',
// // // // //     items: [
// // // // //       { path: '/employees',    icon: Users,        label: 'Employees'        },
// // // // //       { path: '/branches',     icon: Building2,    label: 'Branches'         },
// // // // //       { path: '/attendance',   icon: Clock,        label: 'Attendance'       },
// // // // //       { path: '/leaves',       icon: CalendarDays, label: 'Leave Management' },
// // // // //       { path: '/recruitment',  icon: Briefcase,    label: 'Recruitment'      },
// // // // //       { path: '/certificates', icon: FileText,     label: 'Certificates'     },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     label: 'Administration',
// // // // //     items: [
// // // // //       { path: '/announcements', icon: Megaphone,    label: 'Announcements' },
// // // // //       { path: '/reports',       icon: FileBarChart, label: 'Reports'       },
// // // // //       { path: '/settings',      icon: Settings,     label: 'Settings'      },
// // // // //     ],
// // // // //   },
// // // // // ];

// // // // // const employeeSections = [
// // // // //   {
// // // // //     label: 'Overview',
// // // // //     items: [
// // // // //       { path: '/my-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     label: 'My Work',
// // // // //     items: [
// // // // //       { path: '/my-attendance',  icon: Clock,        label: 'My Attendance'  },
// // // // //       { path: '/my-leaves',      icon: CalendarDays, label: 'My Leaves'      },
// // // // //       { path: '/my-performance', icon: Award,        label: 'My Performance' },
// // // // //       { path: '/my-reports',     icon: FileBarChart, label: 'My Reports'     },
// // // // //     ],
// // // // //   },
// // // // // ];

// // // // // const COLLAPSED_KEY = 'ritco_sidebar_collapsed';

// // // // // // ─── Sidebar ──────────────────────────────────────────────────────────────────
// // // // // const Sidebar = () => {
// // // // //   const { user, logout } = useAuth();
// // // // //   const navigate = useNavigate();

// // // // //   const isAdmin =
// // // // //     user?.role === 'admin' ||
// // // // //     user?.roles?.includes('HR') ||
// // // // //     user?.roles?.includes('ADMIN');

// // // // //   const sections    = isAdmin ? adminSections : employeeSections;
// // // // //   const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
// // // // //   const userRole    = isAdmin ? 'HR Administrator' : 'Employee';

// // // // //   // ── Collapse state (persisted) ─────────────────────────────────────────────
// // // // //   const [collapsed, setCollapsed] = useState(() => {
// // // // //     try { return localStorage.getItem(COLLAPSED_KEY) === 'true'; }
// // // // //     catch { return false; }
// // // // //   });

// // // // //   const toggleCollapsed = () => {
// // // // //     setCollapsed(prev => {
// // // // //       const next = !prev;
// // // // //       try { localStorage.setItem(COLLAPSED_KEY, String(next)); } catch {}
// // // // //       return next;
// // // // //     });
// // // // //   };

// // // // //   const handleLogout = () => { logout(); navigate('/login'); };

// // // // //   return (
// // // // //     <aside
// // // // //       className={`flex flex-col h-screen bg-card border-r border-border transition-all duration-300 ease-in-out ${
// // // // //         collapsed ? 'w-[60px]' : 'w-64'
// // // // //       }`}
// // // // //     >
// // // // //       {/* ── Header ─────────────────────────────────────────────────────────── */}
// // // // //       <div
// // // // //         className={`flex items-center border-b border-border flex-shrink-0 ${
// // // // //           collapsed ? 'flex-col gap-2 py-4 px-1.5' : 'gap-3 p-4'
// // // // //         }`}
// // // // //       >
// // // // //         {/* Logo */}
// // // // //         <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
// // // // //           <span className="text-primary-foreground font-bold text-sm">
// // // // //             {collapsed ? 'R' : 'HR'}
// // // // //           </span>
// // // // //         </div>

// // // // //         {/* Title — expanded only */}
// // // // //         {!collapsed && (
// // // // //           <div className="flex-1 min-w-0">
// // // // //             <h1 className="text-sm font-bold text-foreground leading-tight truncate">
// // // // //               {isAdmin ? 'RITCOltd' : 'Employee Portal'}
// // // // //             </h1>
// // // // //             <p className="text-xs text-muted-foreground">{userRole}</p>
// // // // //           </div>
// // // // //         )}

// // // // //         {/* Pin / Unpin button
// // // // //             • Expanded  → rotated pin icon (looks "pinned")   = image 1
// // // // //             • Collapsed → straight pin icon (click to expand) = image 2
// // // // //         */}
// // // // //         <button
// // // // //           onClick={toggleCollapsed}
// // // // //           title={collapsed ? 'Pin sidebar (expand)' : 'Unpin sidebar (collapse)'}
// // // // //           className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-all flex-shrink-0"
// // // // //         >
// // // // //           <Pin
// // // // //             className={`w-4 h-4 transition-transform duration-300 ${
// // // // //               collapsed ? 'rotate-45 text-muted-foreground' : 'rotate-0 text-primary'
// // // // //             }`}
// // // // //           />
// // // // //         </button>
// // // // //       </div>

// // // // //       {/* ── Navigation ───────────────────────────────────────────────────────── */}
// // // // //       <nav
// // // // //         className="flex-1 overflow-y-auto py-3 px-2"
// // // // //         style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
// // // // //       >
// // // // //         <style>{`nav::-webkit-scrollbar { display: none; }`}</style>

// // // // //         {sections.map((section, si) => (
// // // // //           <div key={section.label} className={si > 0 ? 'mt-4' : ''}>

// // // // //             {/* Section label — expanded only */}
// // // // //             {!collapsed && (
// // // // //               <p className="px-2 mb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
// // // // //                 {section.label}
// // // // //               </p>
// // // // //             )}

// // // // //             {/* Thin divider between sections when collapsed */}
// // // // //             {collapsed && si > 0 && (
// // // // //               <div className="border-t border-border/50 mb-2 mx-1" />
// // // // //             )}

// // // // //             <div className="space-y-0.5">
// // // // //               {section.items.map(item => (
// // // // //                 <NavLink
// // // // //                   key={item.path}
// // // // //                   to={item.path}
// // // // //                   end={item.path === '/' || item.path === '/my-dashboard'}
// // // // //                   title={collapsed ? item.label : undefined}
// // // // //                   className={({ isActive }) =>
// // // // //                     `flex items-center rounded-lg text-sm font-medium transition-all duration-150 ${
// // // // //                       collapsed
// // // // //                         ? 'justify-center w-10 h-10 mx-auto'
// // // // //                         : 'gap-3 px-3 py-2.5'
// // // // //                     } ${
// // // // //                       isActive
// // // // //                         ? 'bg-primary text-primary-foreground shadow-sm'
// // // // //                         : 'text-muted-foreground hover:bg-muted hover:text-foreground'
// // // // //                     }`
// // // // //                   }
// // // // //                 >
// // // // //                   <item.icon className="w-4 h-4 flex-shrink-0" />
// // // // //                   {!collapsed && <span className="truncate">{item.label}</span>}
// // // // //                 </NavLink>
// // // // //               ))}
// // // // //             </div>
// // // // //           </div>
// // // // //         ))}
// // // // //       </nav>

// // // // //       {/* ── Footer ───────────────────────────────────────────────────────────── */}
// // // // //       <div className={`border-t border-border flex-shrink-0 ${collapsed ? 'p-2' : 'p-4'}`}>
// // // // //         {!collapsed ? (
// // // // //           <>
// // // // //             <div className="flex items-center gap-3 mb-3">
// // // // //               <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
// // // // //                 <User className="w-4 h-4 text-primary" />
// // // // //               </div>
// // // // //               <div className="flex-1 min-w-0">
// // // // //                 <p className="text-sm font-medium text-foreground truncate">{displayName}</p>
// // // // //                 <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
// // // // //               </div>
// // // // //             </div>
// // // // //             <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
// // // // //               <LogOut className="w-3.5 h-3.5 mr-2" />
// // // // //               Logout
// // // // //             </Button>
// // // // //           </>
// // // // //         ) : (
// // // // //           <div className="flex flex-col items-center gap-2">
// // // // //             <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
// // // // //               <User className="w-4 h-4 text-primary" />
// // // // //             </div>
// // // // //             <button
// // // // //               onClick={handleLogout}
// // // // //               title="Logout"
// // // // //               className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-destructive transition-colors"
// // // // //             >
// // // // //               <LogOut className="w-4 h-4" />
// // // // //             </button>
// // // // //           </div>
// // // // //         )}
// // // // //       </div>
// // // // //     </aside>
// // // // //   );
// // // // // };

// // // // // export default Sidebar;



// // // // // src/components/Sidebar.tsx
// // // // import React, { useState } from 'react';
// // // // import { NavLink, useNavigate } from 'react-router-dom';
// // // // import { useAuth } from '@/contexts/AuthContext';
// // // // import {
// // // //   LayoutDashboard, Users, CalendarDays, FileText, Clock,
// // // //   LogOut, User, Award, Building2, Briefcase,
// // // //   FileBarChart, Settings, Megaphone, GitBranch, Pin,
// // // // } from 'lucide-react';
// // // // import { Button } from '@/components/ui/button';

// // // // // ─── Nav items (no grouping) ─────────────────────────────────────────────────────────────
// // // // const adminNavItems = [
// // // //   { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
// // // //   { path: '/employees',    icon: Users,        label: 'Employees'        },
// // // //   { path: '/branches',     icon: Building2,    label: 'Branches'         },
// // // //   { path: '/attendance',   icon: Clock,        label: 'Attendance'       },
// // // //   { path: '/leaves',       icon: CalendarDays, label: 'Leave Management' },
// // // //   { path: '/recruitment',  icon: Briefcase,    label: 'Recruitment'      },
// // // //   { path: '/certificates', icon: FileText,     label: 'Certificates'     },
// // // //   { path: '/announcements', icon: Megaphone,    label: 'Announcements' },
// // // //   { path: '/reports',       icon: FileBarChart, label: 'Reports'       },
// // // //   { path: '/settings',      icon: Settings,     label: 'Settings'      },
// // // // ];

// // // // const employeeNavItems = [
// // // //   { path: '/my-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
// // // //   { path: '/my-attendance',  icon: Clock,        label: 'My Attendance'  },
// // // //   { path: '/my-leaves',      icon: CalendarDays, label: 'My Leaves'      },
// // // //   { path: '/my-performance', icon: Award,        label: 'My Performance' },
// // // //   { path: '/my-reports',     icon: FileBarChart, label: 'My Reports'     },
// // // // ];

// // // // const COLLAPSED_KEY = 'ritco_sidebar_collapsed';

// // // // // ─── Sidebar ──────────────────────────────────────────────────────────────────
// // // // const Sidebar = () => {
// // // //   const { user, logout } = useAuth();
// // // //   const navigate = useNavigate();

// // // //   const isAdmin =
// // // //     user?.role === 'admin' ||
// // // //     user?.roles?.includes('HR') ||
// // // //     user?.roles?.includes('ADMIN');

// // // //   const navItems    = isAdmin ? adminNavItems : employeeNavItems;
// // // //   const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
// // // //   const userRole    = isAdmin ? 'HR Administrator' : 'Employee';

// // // //   // ── Collapse state (persisted) ─────────────────────────────────────────────
// // // //   const [collapsed, setCollapsed] = useState(() => {
// // // //     try { return localStorage.getItem(COLLAPSED_KEY) === 'true'; }
// // // //     catch { return false; }
// // // //   });

// // // //   const toggleCollapsed = () => {
// // // //     setCollapsed(prev => {
// // // //       const next = !prev;
// // // //       try { localStorage.setItem(COLLAPSED_KEY, String(next)); } catch {}
// // // //       return next;
// // // //     });
// // // //   };

// // // //   const handleLogout = () => { logout(); navigate('/login'); };

// // // //   return (
// // // //     <aside
// // // //       className={`flex flex-col h-screen bg-card border-r border-border transition-all duration-300 ease-in-out ${
// // // //         collapsed ? 'w-[60px]' : 'w-64'
// // // //       }`}
// // // //     >
// // // //       {/* ── Header ─────────────────────────────────────────────────────────── */}
// // // //       <div
// // // //         className={`flex items-center border-b border-border flex-shrink-0 ${
// // // //           collapsed ? 'flex-col gap-2 py-4 px-1.5' : 'gap-3 p-4'
// // // //         }`}
// // // //       >
// // // //         {/* Logo */}
// // // //         <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
// // // //           <span className="text-primary-foreground font-bold text-sm">
// // // //             {collapsed ? 'R' : 'HR'}
// // // //           </span>
// // // //         </div>

// // // //         {/* Title — expanded only */}
// // // //         {!collapsed && (
// // // //           <div className="flex-1 min-w-0">
// // // //             <h1 className="text-sm font-bold text-foreground leading-tight truncate">
// // // //               {isAdmin ? 'RITCOltd' : 'Employee Portal'}
// // // //             </h1>
// // // //             <p className="text-xs text-muted-foreground">{userRole}</p>
// // // //           </div>
// // // //         )}

// // // //         {/* Pin / Unpin button */}
// // // //         <button
// // // //           onClick={toggleCollapsed}
// // // //           title={collapsed ? 'Pin sidebar (expand)' : 'Unpin sidebar (collapse)'}
// // // //           className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-all flex-shrink-0"
// // // //         >
// // // //           <Pin
// // // //             className={`w-4 h-4 transition-transform duration-300 ${
// // // //               collapsed ? 'rotate-45 text-muted-foreground' : 'rotate-0 text-primary'
// // // //             }`}
// // // //           />
// // // //         </button>
// // // //       </div>

// // // //       {/* ── Navigation (no grouping) ───────────────────────────────────────────────────────── */}
// // // //       <nav
// // // //         className="flex-1 overflow-y-auto py-3 px-2"
// // // //         style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
// // // //       >
// // // //         <style>{`nav::-webkit-scrollbar { display: none; }`}</style>

// // // //         <div className="space-y-0.5">
// // // //           {navItems.map(item => (
// // // //             <NavLink
// // // //               key={item.path}
// // // //               to={item.path}
// // // //               end={item.path === '/' || item.path === '/my-dashboard'}
// // // //               title={collapsed ? item.label : undefined}
// // // //               className={({ isActive }) =>
// // // //                 `flex items-center rounded-lg text-sm font-medium transition-all duration-150 ${
// // // //                   collapsed
// // // //                     ? 'justify-center w-10 h-10 mx-auto'
// // // //                     : 'gap-3 px-3 py-2.5'
// // // //                 } ${
// // // //                   isActive
// // // //                     ? 'bg-primary text-primary-foreground shadow-sm'
// // // //                     : 'text-muted-foreground hover:bg-muted hover:text-foreground'
// // // //                 }`
// // // //               }
// // // //             >
// // // //               <item.icon className="w-4 h-4 flex-shrink-0" />
// // // //               {!collapsed && <span className="truncate">{item.label}</span>}
// // // //             </NavLink>
// // // //           ))}
// // // //         </div>
// // // //       </nav>

// // // //       {/* ── Footer ───────────────────────────────────────────────────────────── */}
// // // //       <div className={`border-t border-border flex-shrink-0 ${collapsed ? 'p-2' : 'p-4'}`}>
// // // //         {!collapsed ? (
// // // //           <>
// // // //             <div className="flex items-center gap-3 mb-3">
// // // //               <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
// // // //                 <User className="w-4 h-4 text-primary" />
// // // //               </div>
// // // //               <div className="flex-1 min-w-0">
// // // //                 <p className="text-sm font-medium text-foreground truncate">{displayName}</p>
// // // //                 <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
// // // //               </div>
// // // //             </div>
// // // //             <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
// // // //               <LogOut className="w-3.5 h-3.5 mr-2" />
// // // //               Logout
// // // //             </Button>
// // // //           </>
// // // //         ) : (
// // // //           <div className="flex flex-col items-center gap-2">
// // // //             <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
// // // //               <User className="w-4 h-4 text-primary" />
// // // //             </div>
// // // //             <button
// // // //               onClick={handleLogout}
// // // //               title="Logout"
// // // //               className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-destructive transition-colors"
// // // //             >
// // // //               <LogOut className="w-4 h-4" />
// // // //             </button>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </aside>
// // // //   );
// // // // };

// // // // export default Sidebar;



// // // // src/components/Sidebar.tsx
// // // import React, { useState } from 'react';
// // // import { NavLink, useNavigate } from 'react-router-dom';
// // // import { useAuth } from '@/contexts/AuthContext';
// // // import {
// // //   LayoutDashboard, Users, CalendarDays, FileText, Clock,
// // //   LogOut, User, Award, Building2, Briefcase,
// // //   FileBarChart, Settings, Megaphone, Pin,
// // // } from 'lucide-react';
// // // import { Button } from '@/components/ui/button';

// // // const adminSections = [
// // //   {
// // //     label: 'Overview',
// // //     items: [
// // //       { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
// // //     ],
// // //   },
// // //   {
// // //     label: 'Management',
// // //     items: [
// // //       { path: '/employees',    icon: Users,        label: 'Employees'        },
// // //       { path: '/branches',     icon: Building2,    label: 'Branches'         },
// // //       { path: '/attendance',   icon: Clock,        label: 'Attendance'       },
// // //       { path: '/leaves',       icon: CalendarDays, label: 'Leave Management' },
// // //       { path: '/recruitment',  icon: Briefcase,    label: 'Recruitment'      },
// // //       { path: '/certificates', icon: FileText,     label: 'Certificates'     },
// // //     ],
// // //   },
// // //   {
// // //     label: 'Administration',
// // //     items: [
// // //       { path: '/announcements', icon: Megaphone,    label: 'Announcements' },
// // //       { path: '/reports',       icon: FileBarChart, label: 'Reports'       },
// // //       { path: '/settings',      icon: Settings,     label: 'Settings'      },
// // //     ],
// // //   },
// // // ];

// // // const employeeSections = [
// // //   {
// // //     label: 'Overview',
// // //     items: [
// // //       { path: '/my-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
// // //     ],
// // //   },
// // //   {
// // //     label: 'My Work',
// // //     items: [
// // //       { path: '/my-attendance',  icon: Clock,        label: 'My Attendance'  },
// // //       { path: '/my-leaves',      icon: CalendarDays, label: 'My Leaves'      },
// // //       { path: '/my-performance', icon: Award,        label: 'My Performance' },
// // //       { path: '/my-reports',     icon: FileBarChart, label: 'My Reports'     },
// // //     ],
// // //   },
// // // ];

// // // const COLLAPSED_KEY = 'ritco_sidebar_collapsed';

// // // // Exact color from the bar chart: #0d9488 (teal-600)
// // // const BRAND = '#0d9488';

// // // const Sidebar = () => {
// // //   const { user, logout } = useAuth();
// // //   const navigate = useNavigate();

// // //   const isAdmin =
// // //     user?.role === 'admin' ||
// // //     user?.roles?.includes('HR') ||
// // //     user?.roles?.includes('ADMIN');

// // //   const sections    = isAdmin ? adminSections : employeeSections;
// // //   const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
// // //   const userRole    = isAdmin ? 'HR Administrator' : 'Employee';

// // //   const [collapsed, setCollapsed] = useState(() => {
// // //     try { return localStorage.getItem(COLLAPSED_KEY) === 'true'; }
// // //     catch { return false; }
// // //   });

// // //   const toggleCollapsed = () => {
// // //     setCollapsed(prev => {
// // //       const next = !prev;
// // //       try { localStorage.setItem(COLLAPSED_KEY, String(next)); } catch {}
// // //       return next;
// // //     });
// // //   };

// // //   const handleLogout = () => { logout(); navigate('/login'); };

// // //   return (
// // //     <aside
// // //       className={`flex flex-col h-screen bg-card border-r border-border transition-all duration-300 ease-in-out ${
// // //         collapsed ? 'w-[60px]' : 'w-64'
// // //       }`}
// // //     >
// // //       {/* ── Header ─────────────────────────────────────────────────────────── */}
// // //       <div
// // //         className={`flex items-center flex-shrink-0 border-b border-border ${
// // //           collapsed ? 'flex-col gap-2 py-4 px-1.5' : 'gap-3 p-4'
// // //         }`}
// // //       >
// // //         {/* Logo badge — exact brand color */}
// // //         <div
// // //           className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
// // //           style={{ backgroundColor: BRAND }}
// // //         >
// // //           <span className="text-white font-bold text-sm tracking-tight">
// // //             {collapsed ? 'R' : 'HR'}
// // //           </span>
// // //         </div>

// // //         {/* Title */}
// // //         {!collapsed && (
// // //           <div className="flex-1 min-w-0">
// // //             <h1 className="text-sm font-bold text-foreground leading-tight truncate">
// // //               {isAdmin ? 'RITCOltd' : 'Employee Portal'}
// // //             </h1>
// // //             <p className="text-xs text-muted-foreground">{userRole}</p>
// // //           </div>
// // //         )}

// // //         {/* Pin / Unpin */}
// // //         <button
// // //           onClick={toggleCollapsed}
// // //           title={collapsed ? 'Pin sidebar (expand)' : 'Unpin sidebar (collapse)'}
// // //           className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-all flex-shrink-0"
// // //         >
// // //           <Pin
// // //             className={`w-4 h-4 transition-transform duration-300 ${collapsed ? 'rotate-45' : 'rotate-0'}`}
// // //             style={{ color: collapsed ? undefined : BRAND }}
// // //           />
// // //         </button>
// // //       </div>

// // //       {/* ── Navigation ───────────────────────────────────────────────────────── */}
// // //       <nav
// // //         className="flex-1 overflow-y-auto py-3 px-2"
// // //         style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
// // //       >
// // //         <style>{`nav::-webkit-scrollbar { display: none; }`}</style>

// // //         {sections.map((section, si) => (
// // //           <div key={section.label} className={si > 0 ? 'mt-4' : ''}>

// // //             {!collapsed && (
// // //               <p className="px-2 mb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
// // //                 {section.label}
// // //               </p>
// // //             )}

// // //             {collapsed && si > 0 && (
// // //               <div className="border-t border-border/50 mb-2 mx-1" />
// // //             )}

// // //             <div className="space-y-0.5">
// // //               {section.items.map(item => (
// // //                 <NavLink
// // //                   key={item.path}
// // //                   to={item.path}
// // //                   end={item.path === '/' || item.path === '/my-dashboard'}
// // //                   title={collapsed ? item.label : undefined}
// // //                 >
// // //                   {({ isActive }) => (
// // //                     <span
// // //                       className={`flex items-center rounded-xl text-sm font-medium transition-all duration-150 ${
// // //                         collapsed ? 'justify-center w-10 h-10 mx-auto' : 'gap-3 px-3 py-2.5'
// // //                       } ${
// // //                         isActive
// // //                           ? 'text-white shadow-md'
// // //                           : 'text-muted-foreground hover:bg-muted hover:text-foreground'
// // //                       }`}
// // //                       style={
// // //                         isActive
// // //                           ? { backgroundColor: BRAND, boxShadow: `0 4px 12px ${BRAND}40` }
// // //                           : {}
// // //                       }
// // //                     >
// // //                       <item.icon className="w-4 h-4 flex-shrink-0" />
// // //                       {!collapsed && <span className="truncate">{item.label}</span>}
// // //                     </span>
// // //                   )}
// // //                 </NavLink>
// // //               ))}
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </nav>

// // //       {/* ── Footer ───────────────────────────────────────────────────────────── */}
// // //       <div className={`border-t border-border flex-shrink-0 ${collapsed ? 'p-2' : 'p-4'}`}>
// // //         {!collapsed ? (
// // //           <>
// // //             <div className="flex items-center gap-3 mb-3">
// // //               <div
// // //                 className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
// // //                 style={{ backgroundColor: `${BRAND}18` }}
// // //               >
// // //                 <User className="w-4 h-4" style={{ color: BRAND }} />
// // //               </div>
// // //               <div className="flex-1 min-w-0">
// // //                 <p className="text-sm font-medium text-foreground truncate">{displayName}</p>
// // //                 <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
// // //               </div>
// // //             </div>
// // //             <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
// // //               <LogOut className="w-3.5 h-3.5 mr-2" />
// // //               Logout
// // //             </Button>
// // //           </>
// // //         ) : (
// // //           <div className="flex flex-col items-center gap-2">
// // //             <div
// // //               className="w-8 h-8 rounded-full flex items-center justify-center"
// // //               style={{ backgroundColor: `${BRAND}18` }}
// // //             >
// // //               <User className="w-4 h-4" style={{ color: BRAND }} />
// // //             </div>
// // //             <button
// // //               onClick={handleLogout}
// // //               title="Logout"
// // //               className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-destructive transition-colors"
// // //             >
// // //               <LogOut className="w-4 h-4" />
// // //             </button>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </aside>
// // //   );
// // // };

// // // export default Sidebar;




// // // src/components/Sidebar.tsx
// // import React, { useState, useEffect } from 'react';
// // import { NavLink, useNavigate } from 'react-router-dom';
// // import { useAuth } from '@/contexts/AuthContext';
// // import {
// //   LayoutDashboard, Users, CalendarDays, FileText, Clock,
// //   LogOut, Award, Building2, Briefcase,
// //   FileBarChart, Settings, Megaphone, Pin,
// // } from 'lucide-react';
// // import { Button } from '@/components/ui/button';
// // import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// // import employeeService, { Employee } from '@/services/employeeService';

// // // ─── Nav items (flat, no groups) ─────────────────────────────────────────────
// // const adminNavItems = [
// //   { path: '/',              icon: LayoutDashboard, label: 'Dashboard'        },
// //   { path: '/employees',     icon: Users,           label: 'Employees'        },
// //   { path: '/branches',      icon: Building2,       label: 'Branches'         },
// //   { path: '/attendance',    icon: Clock,           label: 'Attendance'       },
// //   { path: '/leaves',        icon: CalendarDays,    label: 'Leave Management' },
// //   { path: '/recruitment',   icon: Briefcase,       label: 'Recruitment'      },
// //   { path: '/certificates',  icon: FileText,        label: 'Certificates'     },
// //   { path: '/announcements', icon: Megaphone,       label: 'Announcements'    },
// //   { path: '/reports',       icon: FileBarChart,    label: 'Reports'          },
// //   { path: '/settings',      icon: Settings,        label: 'Settings'         },
// // ];

// // const employeeNavItems = [
// //   { path: '/my-dashboard',   icon: LayoutDashboard, label: 'My Dashboard'  },
// //   { path: '/my-attendance',  icon: Clock,           label: 'My Attendance' },
// //   { path: '/my-leaves',      icon: CalendarDays,    label: 'My Leaves'     },
// //   { path: '/my-performance', icon: Award,           label: 'My Performance'},
// //   { path: '/my-reports',     icon: FileBarChart,    label: 'My Reports'    },
// // ];

// // const COLLAPSED_KEY = 'ritco_sidebar_collapsed';
// // const BRAND = '#0d9488';

// // const Sidebar = () => {
// //   const { user, logout } = useAuth();
// //   const navigate = useNavigate();

// //   const isAdmin =
// //     user?.role === 'admin' ||
// //     user?.roles?.includes('HR') ||
// //     user?.roles?.includes('ADMIN');

// //   const navItems = isAdmin ? adminNavItems : employeeNavItems;

// //   // ── Fetch the real employee profile matching the logged-in user ────────────
// //   const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null);

// //   useEffect(() => {
// //     if (!user?.email) return;
// //     employeeService.getAllEmployees()
// //       .then(list => {
// //         const matched = list.find(
// //           e => e.email?.toLowerCase() === user.email?.toLowerCase()
// //         );
// //         setCurrentEmployee(matched || null);
// //       })
// //       .catch(() => {});
// //   }, [user?.email]);

// //   // Resolved display values — employee data takes priority over auth user
// //   const firstName   = currentEmployee?.firstName || user?.name?.split(' ')[0] || 'User';
// //   const lastName    = currentEmployee?.lastName  || user?.name?.split(' ').slice(1).join(' ') || '';
// //   const displayEmail = currentEmployee?.email   || user?.email || '';
// //   const displayRole  = isAdmin ? 'HR Administrator' : 'Employee';

// //   // Profile picture
// //   const picSrc = currentEmployee?.profilePicture
// //     ? currentEmployee.profilePicture.startsWith('data:')
// //       ? currentEmployee.profilePicture
// //       : `data:image/jpeg;base64,${currentEmployee.profilePicture}`
// //     : null;

// //   // ── Collapse state ─────────────────────────────────────────────────────────
// //   const [collapsed, setCollapsed] = useState(() => {
// //     try { return localStorage.getItem(COLLAPSED_KEY) === 'true'; }
// //     catch { return false; }
// //   });

// //   const toggleCollapsed = () => {
// //     setCollapsed(prev => {
// //       const next = !prev;
// //       try { localStorage.setItem(COLLAPSED_KEY, String(next)); } catch {}
// //       return next;
// //     });
// //   };

// //   const handleLogout = () => { logout(); navigate('/login'); };

// //   return (
// //     <aside
// //       className={`flex flex-col h-screen bg-card border-r border-border transition-all duration-300 ease-in-out ${
// //         collapsed ? 'w-[60px]' : 'w-64'
// //       }`}
// //     >
// //       {/* ── Header ─────────────────────────────────────────────────────────── */}
// //       <div
// //         className={`flex items-center flex-shrink-0 border-b border-border ${
// //           collapsed ? 'flex-col gap-2 py-4 px-1.5' : 'gap-3 p-4'
// //         }`}
// //       >
// //         {/* Logo */}
// //         <div
// //           className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
// //           style={{ backgroundColor: BRAND }}
// //         >
// //           <span className="text-white font-bold text-sm tracking-tight">
// //             {collapsed ? 'R' : 'HR'}
// //           </span>
// //         </div>

// //         {!collapsed && (
// //           <div className="flex-1 min-w-0">
// //             <h1 className="text-sm font-bold text-foreground leading-tight truncate">
// //               {isAdmin ? 'RITCOltd' : 'Employee Portal'}
// //             </h1>
// //             <p className="text-xs text-muted-foreground">{displayRole}</p>
// //           </div>
// //         )}

// //         {/* Pin / Unpin */}
// //         <button
// //           onClick={toggleCollapsed}
// //           title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
// //           className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-all flex-shrink-0"
// //         >
// //           <Pin
// //             className={`w-4 h-4 transition-transform duration-300 ${collapsed ? 'rotate-45' : 'rotate-0'}`}
// //             style={{ color: collapsed ? undefined : BRAND }}
// //           />
// //         </button>
// //       </div>

// //       {/* ── Navigation — flat list, no groups ────────────────────────────────── */}
// //       <nav
// //         className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5"
// //         style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
// //       >
// //         <style>{`nav::-webkit-scrollbar { display: none; }`}</style>

// //         {navItems.map(item => (
// //           <NavLink
// //             key={item.path}
// //             to={item.path}
// //             end={item.path === '/' || item.path === '/my-dashboard'}
// //             title={collapsed ? item.label : undefined}
// //           >
// //             {({ isActive }) => (
// //               <span
// //                 className={`flex items-center rounded-xl text-sm font-medium transition-all duration-150 ${
// //                   collapsed ? 'justify-center w-10 h-10 mx-auto' : 'gap-3 px-3 py-2.5'
// //                 } ${
// //                   isActive ? 'text-white shadow-md' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
// //                 }`}
// //                 style={
// //                   isActive
// //                     ? { backgroundColor: BRAND, boxShadow: `0 4px 12px ${BRAND}40` }
// //                     : {}
// //                 }
// //               >
// //                 <item.icon className="w-4 h-4 flex-shrink-0" />
// //                 {!collapsed && <span className="truncate">{item.label}</span>}
// //               </span>
// //             )}
// //           </NavLink>
// //         ))}
// //       </nav>

// //       {/* ── Footer — real employee profile ───────────────────────────────────── */}
// //       <div className={`border-t border-border flex-shrink-0 ${collapsed ? 'p-2' : 'p-3'}`}>
// //         {!collapsed ? (
// //           <div className="flex items-center gap-3">
// //             {/* Avatar with real profile picture */}
// //             <Avatar className="w-9 h-9 flex-shrink-0 ring-2 ring-offset-1" style={{ '--tw-ring-color': `${BRAND}40` } as React.CSSProperties}>
// //               {picSrc && <AvatarImage src={picSrc} className="object-cover" />}
// //               <AvatarFallback
// //                 className="text-white text-xs font-bold"
// //                 style={{ backgroundColor: BRAND }}
// //               >
// //                 {firstName.charAt(0)}{lastName.charAt(0)}
// //               </AvatarFallback>
// //             </Avatar>

// //             <div className="flex-1 min-w-0">
// //               <p className="text-sm font-semibold text-foreground truncate">
// //                 {firstName} {lastName}
// //               </p>
// //               <p className="text-xs text-muted-foreground truncate">{displayEmail}</p>
// //               <p className="text-[10px] font-bold capitalize" style={{ color: BRAND }}>
// //                 {displayRole}
// //               </p>
// //             </div>

// //             <button
// //               onClick={handleLogout}
// //               title="Logout"
// //               className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-red-50 hover:text-red-500 transition-colors flex-shrink-0"
// //             >
// //               <LogOut className="w-4 h-4" />
// //             </button>
// //           </div>
// //         ) : (
// //           /* Collapsed footer */
// //           <div className="flex flex-col items-center gap-2">
// //             <Avatar className="w-8 h-8">
// //               {picSrc && <AvatarImage src={picSrc} className="object-cover" />}
// //               <AvatarFallback
// //                 className="text-white text-xs font-bold"
// //                 style={{ backgroundColor: BRAND }}
// //               >
// //                 {firstName.charAt(0)}{lastName.charAt(0)}
// //               </AvatarFallback>
// //             </Avatar>
// //             <button
// //               onClick={handleLogout}
// //               title="Logout"
// //               className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-red-50 hover:text-red-500 transition-colors"
// //             >
// //               <LogOut className="w-4 h-4" />
// //             </button>
// //           </div>
// //         )}
// //       </div>
// //     </aside>
// //   );
// // };

// // export default Sidebar;



// // src/components/Sidebar.tsx — HRMS sidebar, no scroll line, bg matches app
// import React, { useState, useEffect } from 'react';
// import { NavLink, useNavigate } from 'react-router-dom';
// import { useAuth } from '@/contexts/AuthContext';
// import {
//   LayoutDashboard, Users, CalendarDays, FileText, Clock,
//   LogOut, Award, Building2, Briefcase,
//   FileBarChart, Settings, Megaphone, Pin,
// } from 'lucide-react';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import employeeService, { Employee } from '@/services/employeeService';

// const adminNavItems = [
//   { path: '/',              icon: LayoutDashboard, label: 'Dashboard'        },
//   { path: '/employees',     icon: Users,           label: 'Employees'        },
//   { path: '/branches',      icon: Building2,       label: 'Branches'         },
//   { path: '/attendance',    icon: Clock,           label: 'Attendance'       },
//   { path: '/leaves',        icon: CalendarDays,    label: 'Leave Management' },
//   { path: '/recruitment',   icon: Briefcase,       label: 'Recruitment'      },
//   { path: '/certificates',  icon: FileText,        label: 'Certificates'     },
//   { path: '/announcements', icon: Megaphone,       label: 'Announcements'    },
//   { path: '/reports',       icon: FileBarChart,    label: 'Reports'          },
//   { path: '/settings',      icon: Settings,        label: 'Settings'         },
// ];

// const employeeNavItems = [
//   { path: '/my-dashboard',   icon: LayoutDashboard, label: 'My Dashboard'  },
//   { path: '/my-attendance',  icon: Clock,           label: 'My Attendance' },
//   { path: '/my-leaves',      icon: CalendarDays,    label: 'My Leaves'     },
//   { path: '/my-performance', icon: Award,           label: 'My Performance'},
//   { path: '/my-reports',     icon: FileBarChart,    label: 'My Reports'    },
// ];

// const COLLAPSED_KEY = 'ritco_sidebar_collapsed';
// const BRAND = '#0d9488';

// const Sidebar = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const isAdmin =
//     user?.role === 'admin' ||
//     user?.roles?.includes('HR') ||
//     user?.roles?.includes('ADMIN');

//   const navItems = isAdmin ? adminNavItems : employeeNavItems;

//   const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null);

//   useEffect(() => {
//     if (!user?.email) return;
//     employeeService.getAllEmployees()
//       .then(list => {
//         const matched = list.find(
//           e => e.email?.toLowerCase() === user.email?.toLowerCase()
//         );
//         setCurrentEmployee(matched || null);
//       })
//       .catch(() => {});
//   }, [user?.email]);

//   const firstName    = currentEmployee?.firstName || user?.name?.split(' ')[0] || 'User';
//   const lastName     = currentEmployee?.lastName  || user?.name?.split(' ').slice(1).join(' ') || '';
//   const displayEmail = currentEmployee?.email     || user?.email || '';
//   const displayRole  = isAdmin ? 'HR Administrator' : 'Employee';

//   const picSrc = currentEmployee?.profilePicture
//     ? currentEmployee.profilePicture.startsWith('data:')
//       ? currentEmployee.profilePicture
//       : `data:image/jpeg;base64,${currentEmployee.profilePicture}`
//     : null;

//   const [collapsed, setCollapsed] = useState(() => {
//     try { return localStorage.getItem(COLLAPSED_KEY) === 'true'; }
//     catch { return false; }
//   });

//   const toggleCollapsed = () => {
//     setCollapsed(prev => {
//       const next = !prev;
//       try { localStorage.setItem(COLLAPSED_KEY, String(next)); } catch {}
//       return next;
//     });
//   };

//   const handleLogout = () => { logout(); navigate('/login'); };

//   return (
//     <aside
//       className={`flex flex-col h-screen transition-all duration-300 ease-in-out flex-shrink-0 ${
//         collapsed ? 'w-[60px]' : 'w-64'
//       }`}
//       style={{ background: 'hsl(var(--background))', borderRight: '1px solid hsl(var(--border))' }}
//     >
//       {/* ── Header ─────────────────────────────────────────────────────────── */}
//       <div
//         className={`flex items-center flex-shrink-0 ${
//           collapsed ? 'flex-col gap-2 py-4 px-1.5' : 'gap-3 p-4'
//         }`}
//         style={{ borderBottom: '1px solid hsl(var(--border))' }}
//       >
//         <div
//           className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
//           style={{ backgroundColor: BRAND }}
//         >
//           <span className="text-white font-bold text-sm tracking-tight">
//             {collapsed ? 'R' : 'HR'}
//           </span>
//         </div>

//         {!collapsed && (
//           <div className="flex-1 min-w-0">
//             <h1 className="text-sm font-bold text-foreground leading-tight truncate">
//               {isAdmin ? 'RITCOltd' : 'Employee Portal'}
//             </h1>
//             <p className="text-xs text-muted-foreground">{displayRole}</p>
//           </div>
//         )}

//         <button
//           onClick={toggleCollapsed}
//           title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//           className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-all flex-shrink-0"
//         >
//           <Pin
//             className={`w-4 h-4 transition-transform duration-300 ${collapsed ? 'rotate-45' : 'rotate-0'}`}
//             style={{ color: collapsed ? undefined : BRAND }}
//           />
//         </button>
//       </div>

//       {/* ── Navigation ─────────────────────────────────────────────────────── */}
//       <nav
//         className="flex-1 py-3 px-2 space-y-0.5"
//         style={{
//           overflowY: 'auto',
//           scrollbarWidth: 'none',
//           msOverflowStyle: 'none',
//         }}
//       >
//         <style>{`
//           aside nav::-webkit-scrollbar { display: none; }
//         `}</style>

//         {navItems.map(item => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             end={item.path === '/' || item.path === '/my-dashboard'}
//             title={collapsed ? item.label : undefined}
//           >
//             {({ isActive }) => (
//               <span
//                 className={`flex items-center rounded-xl text-sm font-medium transition-all duration-150 ${
//                   collapsed ? 'justify-center w-10 h-10 mx-auto' : 'gap-3 px-3 py-2.5'
//                 } ${
//                   isActive ? 'text-white shadow-sm' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
//                 }`}
//                 style={
//                   isActive
//                     ? { backgroundColor: BRAND, boxShadow: `0 2px 8px ${BRAND}40` }
//                     : {}
//                 }
//               >
//                 <item.icon className="w-4 h-4 flex-shrink-0" />
//                 {!collapsed && <span className="truncate">{item.label}</span>}
//               </span>
//             )}
//           </NavLink>
//         ))}
//       </nav>

//       {/* ── Footer ─────────────────────────────────────────────────────────── */}
//       <div
//         className={`flex-shrink-0 ${collapsed ? 'p-2' : 'p-3'}`}
//         style={{ borderTop: '1px solid hsl(var(--border))' }}
//       >
//         {!collapsed ? (
//           <div className="flex items-center gap-3">
//             <Avatar className="w-9 h-9 flex-shrink-0" style={{ boxShadow: `0 0 0 2px ${BRAND}30` }}>
//               {picSrc && <AvatarImage src={picSrc} className="object-cover" />}
//               <AvatarFallback
//                 className="text-white text-xs font-bold"
//                 style={{ backgroundColor: BRAND }}
//               >
//                 {firstName.charAt(0)}{lastName.charAt(0)}
//               </AvatarFallback>
//             </Avatar>

//             <div className="flex-1 min-w-0">
//               <p className="text-sm font-semibold text-foreground truncate">
//                 {firstName} {lastName}
//               </p>
//               <p className="text-xs text-muted-foreground truncate">{displayEmail}</p>
//               <p className="text-[10px] font-bold capitalize" style={{ color: BRAND }}>
//                 {displayRole}
//               </p>
//             </div>

//             <button
//               onClick={handleLogout}
//               title="Logout"
//               className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-red-50 hover:text-red-500 transition-colors flex-shrink-0"
//             >
//               <LogOut className="w-4 h-4" />
//             </button>
//           </div>
//         ) : (
//           <div className="flex flex-col items-center gap-2">
//             <Avatar className="w-8 h-8">
//               {picSrc && <AvatarImage src={picSrc} className="object-cover" />}
//               <AvatarFallback
//                 className="text-white text-xs font-bold"
//                 style={{ backgroundColor: BRAND }}
//               >
//                 {firstName.charAt(0)}{lastName.charAt(0)}
//               </AvatarFallback>
//             </Avatar>
//             <button
//               onClick={handleLogout}
//               title="Logout"
//               className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-red-50 hover:text-red-500 transition-colors"
//             >
//               <LogOut className="w-4 h-4" />
//             </button>
//           </div>
//         )}
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;


// src/components/Sidebar.tsx — HRMS sidebar with blue theme, no scroll line
import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard, Users, CalendarDays, FileText, Clock,
  LogOut, Award, Building2, Briefcase,
  FileBarChart, Settings, Megaphone, Pin, ChevronLeft,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import employeeService, { Employee } from '@/services/employeeService';

const adminNavItems = [
  { path: '/',              icon: LayoutDashboard, label: 'Dashboard'        },
  { path: '/employees',     icon: Users,           label: 'Employees'        },
  { path: '/branches',      icon: Building2,       label: 'Branches'         },
  { path: '/attendance',    icon: Clock,           label: 'Attendance'       },
  { path: '/leaves',        icon: CalendarDays,    label: 'Leave Management' },
  { path: '/recruitment',   icon: Briefcase,       label: 'Recruitment'      },
  { path: '/certificates',  icon: FileText,        label: 'Certificates'     },
  { path: '/announcements', icon: Megaphone,       label: 'Announcements'    },
  { path: '/reports',       icon: FileBarChart,    label: 'Reports'          },
  { path: '/settings',      icon: Settings,        label: 'Settings'         },
];

const employeeNavItems = [
  { path: '/my-dashboard',   icon: LayoutDashboard, label: 'My Dashboard'  },
  { path: '/my-attendance',  icon: Clock,           label: 'My Attendance' },
  { path: '/my-leaves',      icon: CalendarDays,    label: 'My Leaves'     },
  { path: '/my-performance', icon: Award,           label: 'My Performance'},
  { path: '/my-reports',     icon: FileBarChart,    label: 'My Reports'    },
];

const COLLAPSED_KEY = 'ritco_sidebar_collapsed';
const BRAND = '#2563eb'; // Changed to blue

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isAdmin =
    user?.role === 'admin' ||
    user?.roles?.includes('HR') ||
    user?.roles?.includes('ADMIN');

  const navItems = isAdmin ? adminNavItems : employeeNavItems;

  const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    if (!user?.email) return;
    employeeService.getAllEmployees()
      .then(list => {
        const matched = list.find(
          e => e.email?.toLowerCase() === user.email?.toLowerCase()
        );
        setCurrentEmployee(matched || null);
      })
      .catch(() => {});
  }, [user?.email]);

  const firstName    = currentEmployee?.firstName || user?.name?.split(' ')[0] || 'User';
  const lastName     = currentEmployee?.lastName  || user?.name?.split(' ').slice(1).join(' ') || '';
  const displayEmail = currentEmployee?.email     || user?.email || '';
  const displayRole  = isAdmin ? 'HR Administrator' : 'Employee';

  const picSrc = currentEmployee?.profilePicture
    ? currentEmployee.profilePicture.startsWith('data:')
      ? currentEmployee.profilePicture
      : `data:image/jpeg;base64,${currentEmployee.profilePicture}`
    : null;

  const [collapsed, setCollapsed] = useState(() => {
    try { return localStorage.getItem(COLLAPSED_KEY) === 'true'; }
    catch { return false; }
  });

  const toggleCollapsed = () => {
    setCollapsed(prev => {
      const next = !prev;
      try { localStorage.setItem(COLLAPSED_KEY, String(next)); } catch {}
      return next;
    });
  };

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside
      className={`flex flex-col h-screen transition-all duration-300 ease-in-out flex-shrink-0 ${
        collapsed ? 'w-[60px]' : 'w-64'
      }`}
      style={{ background: '#ffffff', borderRight: '1px solid #e5e7eb' }}
    >
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div
        className={`flex items-center flex-shrink-0 ${
          collapsed ? 'flex-col gap-2 py-4 px-1.5' : 'gap-3 p-4'
        }`}
        style={{ borderBottom: '1px solid #e5e7eb' }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
          style={{ backgroundColor: BRAND }}
        >
          <span className="text-white font-bold text-sm tracking-tight">
            {collapsed ? 'R' : 'HR'}
          </span>
        </div>

        {!collapsed && (
          <div className="flex-1 min-w-0">
            <h1 className="text-sm font-bold text-gray-900 leading-tight truncate">
              {isAdmin ? 'RITCOltd' : 'Employee Portal'}
            </h1>
            <p className="text-xs text-gray-500">{displayRole}</p>
          </div>
        )}

        <button
          onClick={toggleCollapsed}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all flex-shrink-0"
        >
          {collapsed ? <ChevronLeft className="w-4 h-4" /> : <Pin className="w-4 h-4" />}
        </button>
      </div>

      {/* ── Navigation ── NO SCROLL LINE ──────────────────────────────────── */}
      <nav
        className="flex-1 py-3 px-2 space-y-0.5"
        style={{
          overflowY: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <style>{`
          aside nav::-webkit-scrollbar { display: none; }
        `}</style>

        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/' || item.path === '/my-dashboard'}
            title={collapsed ? item.label : undefined}
          >
            {({ isActive }) => (
              <span
                className={`flex items-center rounded-xl text-sm font-medium transition-all duration-150 ${
                  collapsed ? 'justify-center w-10 h-10 mx-auto' : 'gap-3 px-3 py-2.5'
                } ${
                  isActive ? 'text-white shadow-sm' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                }`}
                style={
                  isActive
                    ? { backgroundColor: BRAND, boxShadow: `0 2px 8px ${BRAND}40` }
                    : {}
                }
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <div
        className={`flex-shrink-0 ${collapsed ? 'p-2' : 'p-3'}`}
        style={{ borderTop: '1px solid #e5e7eb' }}
      >
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <Avatar className="w-9 h-9 flex-shrink-0" style={{ boxShadow: `0 0 0 2px ${BRAND}30` }}>
              {picSrc && <AvatarImage src={picSrc} className="object-cover" />}
              <AvatarFallback
                className="text-white text-xs font-bold"
                style={{ backgroundColor: BRAND }}
              >
                {firstName.charAt(0)}{lastName.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {firstName} {lastName}
              </p>
              <p className="text-xs text-gray-500 truncate">{displayEmail}</p>
              <p className="text-[10px] font-bold capitalize" style={{ color: BRAND }}>
                {displayRole}
              </p>
            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors flex-shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Avatar className="w-8 h-8">
              {picSrc && <AvatarImage src={picSrc} className="object-cover" />}
              <AvatarFallback
                className="text-white text-xs font-bold"
                style={{ backgroundColor: BRAND }}
              >
                {firstName.charAt(0)}{lastName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <button
              onClick={handleLogout}
              title="Logout"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;