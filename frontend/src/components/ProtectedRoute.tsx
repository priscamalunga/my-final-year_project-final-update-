// // components/ProtectedRoute.tsx
// import React from 'react';
// import { Navigate, Outlet } from 'react-router-dom';
// import { useAuth } from '@/contexts/AuthContext';

// interface ProtectedRouteProps {
//   allowedRoles?: ('admin' | 'employee')[];
// }

// const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
//   const { user, isLoading } = useAuth();

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
//           <p className="mt-4 text-muted-foreground">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   if (allowedRoles && !allowedRoles.includes(user.role)) {
//     // Redirect to appropriate dashboard based on role
//     if (user.role === 'admin') {
//       return <Navigate to="/" replace />;
//     } else {
//       return <Navigate to="/my-dashboard" replace />;
//     }
//   }

//   return <Outlet />;
// };

// export default ProtectedRoute;


// components/ProtectedRoute.tsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext'; // Make sure this path is correct

interface ProtectedRouteProps {
  allowedRoles?: ('admin' | 'employee')[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to appropriate dashboard based on role
    if (user.role === 'admin') {
      return <Navigate to="/" replace />;
    } else {
      return <Navigate to="/my-dashboard" replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;