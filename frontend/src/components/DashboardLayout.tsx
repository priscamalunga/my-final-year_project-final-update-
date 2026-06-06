// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
// import { AppSidebar } from "@/components/AppSidebar";
// import { useAuth } from "@/contexts/AuthContext";
// import { Bell } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";

// const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const navigate = useNavigate();
//   const { user } = useAuth();

//   const handleNotificationClick = () => {
//     navigate("/announcements");
//   };

//   return (
//     <SidebarProvider>
//       <div className="min-h-screen flex w-full">
//         <AppSidebar />
//         <div className="flex-1 flex flex-col min-w-0">
//           <header className="h-14 flex items-center justify-between border-b border-border bg-card px-4 sticky top-0 z-10">
//             <div className="flex items-center gap-3">
//               <SidebarTrigger className="text-muted-foreground" />
//               <div className="hidden sm:block">
//                 <h1 className="text-sm font-display font-semibold text-foreground">
//                   Welcome, {user?.name?.split(" ")[0]}
//                 </h1>
//               </div>
//             </div>
//             <div className="flex items-center gap-2">
//               <Button 
//                 variant="ghost" 
//                 size="icon" 
//                 className="relative text-muted-foreground hover:text-foreground transition-colors"
//                 onClick={handleNotificationClick}
//                 title="View announcements and notifications"
//               >
//                 <Bell className="w-4 h-4" />
//                 <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-destructive text-destructive-foreground">
//                   3
//                 </Badge>
//               </Button>
//             </div>
//           </header>
//           <main className="flex-1 p-4 md:p-6 overflow-auto">{children}</main>
//         </div>
//       </div>
//     </SidebarProvider>
//   );
// };

// export default DashboardLayout;


// src/layouts/DashboardLayout.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { AppSidebar } from "@/components/AppSidebar";
import UserProfileMenu from "@/components/UserProfileMenu";
import { Bell } from "lucide-react";
import FilterBar from "@/components/FilterBar";
import { Badge } from "@/components/ui/badge";

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex w-full bg-gray-50">
      <AppSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header
          className="h-14 flex items-center justify-between px-6 flex-shrink-0 bg-white"
          style={{ borderBottom: "1px solid #f0f0f0", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}
        >
          {/* Search + filter */}
          <div className="w-64">
            <FilterBar value={{}} onChange={() => {}} onGenerateReport={() => {}} />
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/announcements")}
              className="relative w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors border border-gray-100"
            >
              <Bell className="w-4 h-4" />
              <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-red-500 text-white border-0">
                3
              </Badge>
            </button>

            <UserProfileMenu />
          </div>
        </header>

        <main className="flex-1 overflow-hidden bg-gray-50/80">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;