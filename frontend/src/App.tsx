
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider } from '@/contexts/AuthContext';
// import ProtectedRoute from '@/components/ProtectedRoute';
// import Layout from '@/components/Layout';
// import ResetPassword from "./pages/ResetPassword";

// // HR/Admin Pages
// import Index from '@/pages/Index';
// import Employees from '@/pages/Employees';
// import Leaves from '@/pages/Leaves';
// import Certificates from '@/pages/Certificates';
// import Attendance from '@/pages/Attendance';
// import Recruitment from '@/pages/Recruitment';
// import Announcements from '@/pages/Announcements';
// import Branches from '@/pages/Branches';
// import Reports from '@/pages/Reports';
// import CreateAnnouncement from '@/pages/CreateAnnouncement';
// import Settings from '@/pages/Settings';
// import ForgotPassword from "./pages/ForgotPassword";
// import PayrollPage from '@/pages/PayrollPage';

// // Employee Pages
// import MyDashboard from '@/pages/MyDashboard';
// import MyAttendance from '@/pages/MyAttendance';
// import MyLeaves from '@/pages/MyLeaves';
// import MyPerformance from '@/pages/MyPerformance';
// import MyReports from '@/pages/MyReports';

// // Auth Pages
// import Login from '@/pages/Login';
// import Register from '@/pages/Register';
// import NotFound from '@/pages/NotFound';

// function App() {
//   return (
//     <Router
//       future={{
//         v7_startTransition: true,
//         v7_relativeSplatPath: true,
//       }}
//     >
//       <AuthProvider>
//         <Routes>
//           {/* Public Routes */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/reset-password" element={<ResetPassword />} />
//           <Route path="/forgot-password" element={<ForgotPassword />} />

//           {/* Root redirect — sends to correct dashboard based on role */}
//           <Route path="/" element={<Navigate to="/dashboard" replace />} />

//           {/* HR/Admin Routes */}
//           <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
//             <Route element={<Layout />}>
//               <Route path="/dashboard" element={<Index />} />
//               <Route path="/employees" element={<Employees />} />
//               <Route path="/leaves" element={<Leaves />} />
//               <Route path="/attendance" element={<Attendance />} />
//               <Route path="/certificates" element={<Certificates />} />
//               <Route path="/recruitment" element={<Recruitment />} />
//               <Route path="/announcements" element={<Announcements />} />
//               <Route path="/announcements/create" element={<CreateAnnouncement />} />
//               <Route path="/branches" element={<Branches />} />
//               <Route path="/reports" element={<Reports />} />
//               <Route path="/settings" element={<Settings />} />
//               <Route path="/payroll" element={<PayrollPage />} />
//             </Route>
//           </Route>

//           {/* Employee Routes */}
//           <Route element={<ProtectedRoute allowedRoles={['employee']} />}>
//             <Route element={<Layout />}>
//               <Route path="/my-dashboard" element={<MyDashboard />} />
//               <Route path="/my-attendance" element={<MyAttendance />} />
//               <Route path="/my-leaves" element={<MyLeaves />} />
//               <Route path="/my-performance" element={<MyPerformance />} />
//               <Route path="/my-reports" element={<MyReports />} />
//             </Route>
//           </Route>

//           {/* 404 Route */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </AuthProvider>
//     </Router>
//   );
// }

// export default App;


import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import Layout from '@/components/Layout';
import ResetPassword from "./pages/ResetPassword";

// HR/Admin Pages
import Index from '@/pages/Index';
import Employees from '@/pages/Employees';
import Leaves from '@/pages/Leaves';
import Certificates from '@/pages/Certificates';
import Attendance from '@/pages/Attendance';
import Recruitment from '@/pages/Recruitment';
import Announcements from '@/pages/Announcements';
import Branches from '@/pages/Branches';
import Reports from '@/pages/Reports';
import CreateAnnouncement from '@/pages/CreateAnnouncement';
import Settings from '@/pages/Settings';
import ForgotPassword from "./pages/ForgotPassword";
import PayrollPage from '@/pages/PayrollPage';

// Employee Pages
import MyDashboard from '@/pages/MyDashboard';
import MyAttendance from '@/pages/MyAttendance';
import MyLeaves from '@/pages/MyLeaves';
import MyPerformance from '@/pages/MyPerformance';
import MyReports from '@/pages/MyReports';

// Auth Pages
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import NotFound from '@/pages/NotFound';

// Import HomePage
import HomePage from '@/pages/Homepage'; // Adjust the path based on where you saved HomePage

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />  {/* Home page - always visible */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* HR/Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Index />} />
              <Route path="/employees" element={<Employees />} />
              <Route path="/leaves" element={<Leaves />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/certificates" element={<Certificates />} />
              <Route path="/recruitment" element={<Recruitment />} />
              <Route path="/announcements" element={<Announcements />} />
              <Route path="/announcements/create" element={<CreateAnnouncement />} />
              <Route path="/branches" element={<Branches />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/payroll" element={<PayrollPage />} />
            </Route>
          </Route>

          {/* Employee Routes */}
          <Route element={<ProtectedRoute allowedRoles={['employee']} />}>
            <Route element={<Layout />}>
              <Route path="/my-dashboard" element={<MyDashboard />} />
              <Route path="/my-attendance" element={<MyAttendance />} />
              <Route path="/my-leaves" element={<MyLeaves />} />
              <Route path="/my-performance" element={<MyPerformance />} />
              <Route path="/my-reports" element={<MyReports />} />
            </Route>
          </Route>

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;