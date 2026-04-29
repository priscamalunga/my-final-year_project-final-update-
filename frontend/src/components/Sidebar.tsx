// // // // src/components/Sidebar.tsx
// // // import React from 'react';
// // // import { NavLink, useNavigate } from 'react-router-dom';
// // // import { useAuth } from '@/contexts/AuthContext';
// // // import {
// // //   LayoutDashboard,
// // //   Users,
// // //   CalendarDays,
// // //   FileText,
// // //   Clock,
// // //   LogOut,
// // //   User,
// // //   Award,
// // //   Building2,
// // // } from 'lucide-react';
// // // import { Button } from '@/components/ui/button';

// // // const Sidebar = () => {
// // //   const { user, logout } = useAuth();
// // //   const navigate = useNavigate();
// // //   const isAdmin = user?.role === 'admin' || user?.roles?.includes('HR') || user?.roles?.includes('ADMIN');

// // //   const handleLogout = () => {
// // //     logout();
// // //     navigate('/login');
// // //   };

// // //   const adminNavItems = [
// // //     { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
// // //     { path: '/employees', icon: Users, label: 'Employees' },
// // //     { path: '/leaves', icon: CalendarDays, label: 'Leave Management' },
// // //     { path: '/certificates', icon: FileText, label: 'Certificates' },
// // //   ];

// // //   const employeeNavItems = [
// // //     { path: '/my-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
// // //     { path: '/my-attendance', icon: Clock, label: 'My Attendance' },
// // //     { path: '/my-leaves', icon: CalendarDays, label: 'My Leaves' },
// // //     { path: '/my-performance', icon: Award, label: 'My Performance' },
// // //   ];

// // //   const navItems = isAdmin ? adminNavItems : employeeNavItems;
  
// // //   // Get user display name
// // //   const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
// // //   const userRole = isAdmin ? 'HR Admin' : 'Employee';

// // //   return (
// // //     <aside className="w-64 bg-card border-r border-border flex flex-col">
// // //       <div className="p-6 border-b border-border">
// // //         <div className="flex items-center gap-2">
// // //           <Building2 className="w-6 h-6 text-primary" />
// // //           <h1 className="text-xl font-display font-bold text-foreground">
// // //             {isAdmin ? 'HR Portal' : 'Employee Portal'}
// // //           </h1>
// // //         </div>
// // //         <p className="text-xs text-muted-foreground mt-2">
// // //           Logged in as <span className="font-medium">{userRole}</span>
// // //         </p>
// // //       </div>

// // //       <nav className="flex-1 p-4 space-y-1">
// // //         {navItems.map((item) => (
// // //           <NavLink
// // //             key={item.path}
// // //             to={item.path}
// // //             className={({ isActive }) =>
// // //               `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
// // //                 isActive
// // //                   ? 'bg-primary text-primary-foreground'
// // //                   : 'text-muted-foreground hover:bg-muted hover:text-foreground'
// // //               }`
// // //             }
// // //           >
// // //             <item.icon className="w-4 h-4" />
// // //             {item.label}
// // //           </NavLink>
// // //         ))}
// // //       </nav>

// // //       <div className="p-4 border-t border-border">
// // //         <div className="flex items-center gap-3 mb-4">
// // //           <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
// // //             <User className="w-4 h-4 text-primary" />
// // //           </div>
// // //           <div className="flex-1 min-w-0">
// // //             <p className="text-sm font-medium text-foreground truncate">
// // //               {displayName}
// // //             </p>
// // //             <p className="text-xs text-muted-foreground truncate">
// // //               {user?.email}
// // //             </p>
// // //           </div>
// // //         </div>
// // //         <Button variant="outline" className="w-full" onClick={handleLogout}>
// // //           <LogOut className="w-4 h-4 mr-2" />
// // //           Logout
// // //         </Button>
// // //       </div>
// // //     </aside>
// // //   );
// // // };

// // // export default Sidebar;


// // // src/components/Sidebar.tsx
// // import React from 'react';
// // import { NavLink, useNavigate } from 'react-router-dom';
// // import { useAuth } from '@/contexts/AuthContext';
// // import {
// //   LayoutDashboard,
// //   Users,
// //   CalendarDays,
// //   FileText,
// //   Clock,
// //   LogOut,
// //   User,
// //   Award,
// //   Building2,
// //   Briefcase,
// //   Bell,
// //   FileBarChart,
// //   Settings,
// //   Megaphone,
// //   GitBranch,
// // } from 'lucide-react';
// // import { Button } from '@/components/ui/button';

// // const Sidebar = () => {
// //   const { user, logout } = useAuth();
// //   const navigate = useNavigate();
// //   const isAdmin = user?.role === 'admin' || user?.roles?.includes('HR') || user?.roles?.includes('ADMIN');

// //   const handleLogout = () => {
// //     logout();
// //     navigate('/login');
// //   };

// //   const adminNavItems = [
// //     { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
// //     { path: '/employees', icon: Users, label: 'Employees' },
// //     { path: '/leaves', icon: CalendarDays, label: 'Leave Management' },
// //     { path: '/attendance', icon: Clock, label: 'Attendance' },
// //     { path: '/certificates', icon: FileText, label: 'Certificates' },
// //     { path: '/recruitment', icon: Briefcase, label: 'Recruitment' },
// //     { path: '/announcements', icon: Megaphone, label: 'Announcements' },
// //     { path: '/branches', icon: GitBranch, label: 'Branches' },
// //     { path: '/reports', icon: FileBarChart, label: 'Reports' },
// //     { path: '/settings', icon: Settings, label: 'Settings' },
// //   ];

// //   const employeeNavItems = [
// //     { path: '/my-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
// //     { path: '/my-attendance', icon: Clock, label: 'My Attendance' },
// //     { path: '/my-leaves', icon: CalendarDays, label: 'My Leaves' },
// //     { path: '/my-performance', icon: Award, label: 'My Performance' },
// //     { path: '/my-reports', icon: FileBarChart, label: 'My Reports' },
// //   ];

// //   const navItems = isAdmin ? adminNavItems : employeeNavItems;
  
// //   const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
// //   const userRole = isAdmin ? 'HR Administrator' : 'Employee';

// //   return (
// //     <aside className="w-64 bg-card border-r border-border flex flex-col">
// //       <div className="p-6 border-b border-border">
// //         <div className="flex items-center gap-2">
// //           <Building2 className="w-6 h-6 text-primary" />
// //           <h1 className="text-xl font-display font-bold text-foreground">
// //             {isAdmin ? 'HR Portal' : 'Employee Portal'}
// //           </h1>
// //         </div>
// //         <p className="text-xs text-muted-foreground mt-2">
// //           Logged in as <span className="font-medium">{userRole}</span>
// //         </p>
// //       </div>

// //       <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
// //         {navItems.map((item) => (
// //           <NavLink
// //             key={item.path}
// //             to={item.path}
// //             className={({ isActive }) =>
// //               `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
// //                 isActive
// //                   ? 'bg-primary text-primary-foreground'
// //                   : 'text-muted-foreground hover:bg-muted hover:text-foreground'
// //               }`
// //             }
// //           >
// //             <item.icon className="w-4 h-4" />
// //             {item.label}
// //           </NavLink>
// //         ))}
// //       </nav>

// //       <div className="p-4 border-t border-border">
// //         <div className="flex items-center gap-3 mb-4">
// //           <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
// //             <User className="w-4 h-4 text-primary" />
// //           </div>
// //           <div className="flex-1 min-w-0">
// //             <p className="text-sm font-medium text-foreground truncate">
// //               {displayName}
// //             </p>
// //             <p className="text-xs text-muted-foreground truncate">
// //               {user?.email}
// //             </p>
// //           </div>
// //         </div>
// //         <Button variant="outline" className="w-full" onClick={handleLogout}>
// //           <LogOut className="w-4 h-4 mr-2" />
// //           Logout
// //         </Button>
// //       </div>
// //     </aside>
// //   );
// // };

// // export default Sidebar;


// // src/components/Sidebar.tsx
// import React from 'react';
// import { NavLink, useNavigate } from 'react-router-dom';
// import { useAuth } from '@/contexts/AuthContext';
// import {
//   LayoutDashboard,
//   Users,
//   CalendarDays,
//   FileText,
//   Clock,
//   LogOut,
//   User,
//   Award,
//   Building2,
//   Briefcase,
//   Bell,
//   FileBarChart,
//   Settings,
//   Megaphone,
//   GitBranch,
// } from 'lucide-react';
// import { Button } from '@/components/ui/button';

// const Sidebar = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const isAdmin = user?.role === 'admin' || user?.roles?.includes('HR') || user?.roles?.includes('ADMIN');

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   const adminNavItems = [
//     { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
//     { path: '/employees', icon: Users, label: 'Employees' },
//     { path: '/leaves', icon: CalendarDays, label: 'Leave Management' },
//     { path: '/attendance', icon: Clock, label: 'Attendance' },
//     { path: '/certificates', icon: FileText, label: 'Certificates' },
//     { path: '/recruitment', icon: Briefcase, label: 'Recruitment' },
//     { path: '/announcements', icon: Megaphone, label: 'Announcements' },
//     { path: '/branches', icon: GitBranch, label: 'Branches' },
//     { path: '/reports', icon: FileBarChart, label: 'Reports' },
//     { path: '/settings', icon: Settings, label: 'Settings' },
//   ];

//   const employeeNavItems = [
//     { path: '/my-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
//     { path: '/my-attendance', icon: Clock, label: 'My Attendance' },
//     { path: '/my-leaves', icon: CalendarDays, label: 'My Leaves' },
//     { path: '/my-performance', icon: Award, label: 'My Performance' },
//     { path: '/my-reports', icon: FileBarChart, label: 'My Reports' },
//   ];

//   const navItems = isAdmin ? adminNavItems : employeeNavItems;
  
//   const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
//   const userRole = isAdmin ? 'HR Administrator' : 'Employee';

//   return (
//     <aside className="w-64 bg-card border-r border-border flex flex-col h-screen">
//       <div className="p-6 border-b border-border flex-shrink-0">
//         <div className="flex items-center gap-2">
//           <Building2 className="w-6 h-6 text-primary" />
//           <h1 className="text-xl font-display font-bold text-foreground">
//             {isAdmin ? 'HR Portal' : 'Employee Portal'}
//           </h1>
//         </div>
//         <p className="text-xs text-muted-foreground mt-2">
//           Logged in as <span className="font-medium">{userRole}</span>
//         </p>
//       </div>

//       {/* Navigation - no scrollbar */}
//       <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-none">
//         {navItems.map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
//                 isActive
//                   ? 'bg-primary text-primary-foreground'
//                   : 'text-muted-foreground hover:bg-muted hover:text-foreground'
//               }`
//             }
//           >
//             <item.icon className="w-4 h-4" />
//             {item.label}
//           </NavLink>
//         ))}
//       </nav>

//       <div className="p-4 border-t border-border flex-shrink-0">
//         <div className="flex items-center gap-3 mb-4">
//           <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
//             <User className="w-4 h-4 text-primary" />
//           </div>
//           <div className="flex-1 min-w-0">
//             <p className="text-sm font-medium text-foreground truncate">
//               {displayName}
//             </p>
//             <p className="text-xs text-muted-foreground truncate">
//               {user?.email}
//             </p>
//           </div>
//         </div>
//         <Button variant="outline" className="w-full" onClick={handleLogout}>
//           <LogOut className="w-4 h-4 mr-2" />
//           Logout
//         </Button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;



// src/components/Sidebar.tsx
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard, Users, CalendarDays, FileText, Clock,
  LogOut, User, Award, Building2, Briefcase, Bell,
  FileBarChart, Settings, Megaphone, GitBranch,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin' || user?.roles?.includes('HR') || user?.roles?.includes('ADMIN');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const adminNavItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/employees', icon: Users, label: 'Employees' },
    { path: '/leaves', icon: CalendarDays, label: 'Leave Management' },
    { path: '/attendance', icon: Clock, label: 'Attendance' },
    { path: '/certificates', icon: FileText, label: 'Certificates' },
    { path: '/recruitment', icon: Briefcase, label: 'Recruitment' },
    { path: '/announcements', icon: Megaphone, label: 'Announcements' },
    { path: '/branches', icon: GitBranch, label: 'Branches' },
    { path: '/reports', icon: FileBarChart, label: 'Reports' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  const employeeNavItems = [
    { path: '/my-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
    { path: '/my-attendance', icon: Clock, label: 'My Attendance' },
    { path: '/my-leaves', icon: CalendarDays, label: 'My Leaves' },
    { path: '/my-performance', icon: Award, label: 'My Performance' },
    { path: '/my-reports', icon: FileBarChart, label: 'My Reports' },
  ];

  const navItems = isAdmin ? adminNavItems : employeeNavItems;
  const displayName = user?.name || user?.username || user?.email?.split('@')[0] || 'User';
  const userRole = isAdmin ? 'HR Administrator' : 'Employee';

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <Building2 className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-base font-display font-bold text-foreground leading-tight">
              {isAdmin ? 'HR Portal' : 'Employee Portal'}
            </h1>
            <p className="text-xs text-muted-foreground">
              {userRole}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation — scrollbar hidden via inline style */}
      <nav
        className="flex-1 p-3 space-y-0.5 overflow-y-auto"
        style={{
          scrollbarWidth: 'none',        /* Firefox */
          msOverflowStyle: 'none',       /* IE/Edge */
        }}
      >
        <style>{`nav::-webkit-scrollbar { display: none; }`}</style>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`
            }
          >
            <item.icon className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User footer */}
      <div className="p-4 border-t border-border flex-shrink-0">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <User className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{displayName}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
          <LogOut className="w-3.5 h-3.5 mr-2" />
          Logout
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;