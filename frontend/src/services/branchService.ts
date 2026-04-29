// // import { fetchAPI } from "@/services/api";

// // // Branch Service - API Client for Branch Management
// // // Connects to Java backend for branch operations

// // const API_BASE_PATH = "/branches";

// // function serviceFetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
// //   const fullPath = `${API_BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
// //   return fetchAPI<T>(fullPath, options);
// // }

// // // ─── Types/Interfaces ─────────────────────────────────────────────────────

// // export interface Branch {
// //   branchId?: number;
// //   branchName: string;
// //   location: string;
// //   manager?: string;
// //   totalEmployees?: number;
// //   totalVehicles?: number;
// //   reportsOrNotes?: string;
// //   phone?: string;
// //   email?: string;
// //   status?: string;
// // }

// // export interface EmployeeDTO {
// //   employeeId?: number;
// //   firstName?: string;
// //   lastName?: string;
// //   email?: string;
// //   department?: string;
// //   jobTitle?: string;
// // }

// // export interface VehicleDTO {
// //   vehicleId?: number;
// //   registrationNumber?: string;
// //   makeModel?: string;
// //   driverName?: string;
// //   status?: string;
// // }

// // export interface BranchWithDetails extends Branch {
// //   employees?: EmployeeDTO[];
// //   vehicles?: VehicleDTO[];
// // }

// // // ─── Service Methods ──────────────────────────────────────────────────────

// // export const branchService = {
// //   // ─── Read Operations ────────────────────────────────────────────────────

// //   /**
// //    * Get all branches
// //    * GET /api/branches
// //    */
// //   async getAllBranches(): Promise<Branch[]> {
// //     return serviceFetchAPI<Branch[]>("");
// //   },

// //   /**
// //    * Get branch by ID
// //    * GET /api/branches/{id}
// //    */
// //   async getBranchById(id: number): Promise<Branch> {
// //     return serviceFetchAPI<Branch>(`/${id}`);
// //   },

// //   /**
// //    * Get branch details with employees and vehicles
// //    * GET /api/branches/{id}/details
// //    */
// //   async getBranchDetails(id: number): Promise<BranchWithDetails> {
// //     return serviceFetchAPI<BranchWithDetails>(`/${id}/details`);
// //   },

// //   /**
// //    * Search branches by keyword
// //    * GET /api/branches/search?q=keyword
// //    */
// //   async searchBranches(keyword: string): Promise<Branch[]> {
// //     return serviceFetchAPI<Branch[]>(`/search?q=${encodeURIComponent(keyword)}`);
// //   },

// //   // ─── Write Operations ──────────────────────────────────────────────────

// //   /**
// //    * Create a new branch
// //    * POST /api/branches
// //    */
// //   async createBranch(branch: Omit<Branch, "branchId">): Promise<Branch> {
// //     return serviceFetchAPI<Branch>("", {
// //       method: "POST",
// //       body: JSON.stringify(branch),
// //     });
// //   },

// //   /**
// //    * Update an existing branch
// //    * PUT /api/branches/{id}
// //    */
// //   async updateBranch(
// //     id: number,
// //     updates: Partial<Branch>
// //   ): Promise<Branch> {
// //     return serviceFetchAPI<Branch>(`/${id}`, {
// //       method: "PUT",
// //       body: JSON.stringify(updates),
// //     });
// //   },

// //   /**
// //    * Delete a branch
// //    * DELETE /api/branches/{id}
// //    */
// //   async deleteBranch(id: number): Promise<void> {
// //     await serviceFetchAPI<void>(`/${id}`, {
// //       method: "DELETE",
// //     });
// //   },

// //   // ─── Assignment Operations ─────────────────────────────────────────────

// //   /**
// //    * Assign employee to branch
// //    * POST /api/branches/{branchId}/assign-employee/{employeeId}
// //    */
// //   async assignEmployeeToBranch(
// //     branchId: number,
// //     employeeId: number
// //   ): Promise<{ message: string }> {
// //     return serviceFetchAPI<{ message: string }>(
// //       `/${branchId}/assign-employee/${employeeId}`,
// //       {
// //         method: "POST",
// //       }
// //     );
// //   },

// //   /**
// //    * Assign vehicle to branch
// //    * POST /api/branches/{branchId}/assign-vehicle/{vehicleId}
// //    */
// //   async assignVehicleToBranch(
// //     branchId: number,
// //     vehicleId: number
// //   ): Promise<{ message: string }> {
// //     return serviceFetchAPI<{ message: string }>(
// //       `/${branchId}/assign-vehicle/${vehicleId}`,
// //       {
// //         method: "POST",
// //       }
// //     );
// //   },

// //   /**
// //    * Unassign employee from branch
// //    * DELETE /api/branches/{branchId}/unassign-employee/{employeeId}
// //    */
// //   async unassignEmployeeFromBranch(
// //     branchId: number,
// //     employeeId: number
// //   ): Promise<{ message: string }> {
// //     return serviceFetchAPI<{ message: string }>(
// //       `/${branchId}/unassign-employee/${employeeId}`,
// //       {
// //         method: "DELETE",
// //       }
// //     );
// //   },

// //   /**
// //    * Unassign vehicle from branch
// //    * DELETE /api/branches/{branchId}/unassign-vehicle/{vehicleId}
// //    */
// //   async unassignVehicleFromBranch(
// //     branchId: number,
// //     vehicleId: number
// //   ): Promise<{ message: string }> {
// //     return serviceFetchAPI<{ message: string }>(
// //       `/${branchId}/unassign-vehicle/${vehicleId}`,
// //       {
// //         method: "DELETE",
// //       }
// //     );
// //   },

// //   // ─── Availability Operations ───────────────────────────────────────────

// //   /**
// //    * Get available employees (not assigned to any branch)
// //    * GET /api/branches/available/employees
// //    */
// //   async getAvailableEmployees(): Promise<EmployeeDTO[]> {
// //     return serviceFetchAPI<EmployeeDTO[]>("/available/employees");
// //   },

// //   /**
// //    * Get available vehicles (not assigned to any branch)
// //    * GET /api/branches/available/vehicles
// //    */
// //   async getAvailableVehicles(): Promise<VehicleDTO[]> {
// //     return serviceFetchAPI<VehicleDTO[]>("/available/vehicles");
// //   },
// // };

// // export default branchService;



// // src/services/branchService.ts
// import { fetchAPI } from "@/services/api";

// const API_BASE_PATH = "/branches";

// // Helper to get auth token from localStorage
// const getAuthToken = (): string | null => {
//   return localStorage.getItem("token") || sessionStorage.getItem("token");
// };

// function serviceFetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
//   const fullPath = `${API_BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
  
//   // Get token and add to headers
//   const token = getAuthToken();
//   const headers: HeadersInit = {
//     "Content-Type": "application/json",
//     ...(options?.headers || {}),
//   };
  
//   if (token) {
//     headers["Authorization"] = `Bearer ${token}`;
//   }
  
//   const authOptions: RequestInit = {
//     ...options,
//     headers,
//   };
  
//   return fetchAPI<T>(fullPath, authOptions);
// }

// // Rest of your service remains the same...
// export const branchService = {
//   async getAllBranches(): Promise<Branch[]> {
//     return serviceFetchAPI<Branch[]>("");
//   },
  
//   async getBranchById(id: number): Promise<Branch> {
//     return serviceFetchAPI<Branch>(`/${id}`);
//   },
  
//   async getBranchDetails(id: number): Promise<BranchWithDetails> {
//     return serviceFetchAPI<BranchWithDetails>(`/${id}/details`);
//   },
  
//   async getAvailableEmployees(): Promise<EmployeeDTO[]> {
//     return serviceFetchAPI<EmployeeDTO[]>("/available/employees");
//   },
  
//   async getAvailableVehicles(): Promise<VehicleDTO[]> {
//     return serviceFetchAPI<VehicleDTO[]>("/available/vehicles");
//   },
  
//   async assignEmployeeToBranch(branchId: number, employeeId: number): Promise<{ message: string }> {
//     return serviceFetchAPI<{ message: string }>(
//       `/${branchId}/assign-employee/${employeeId}`,
//       { method: "POST" }
//     );
//   },
  
//   async assignVehicleToBranch(branchId: number, vehicleId: number): Promise<{ message: string }> {
//     return serviceFetchAPI<{ message: string }>(
//       `/${branchId}/assign-vehicle/${vehicleId}`,
//       { method: "POST" }
//     );
//   },
  
//   async unassignEmployeeFromBranch(branchId: number, employeeId: number): Promise<{ message: string }> {
//     return serviceFetchAPI<{ message: string }>(
//       `/${branchId}/unassign-employee/${employeeId}`,
//       { method: "DELETE" }
//     );
//   },
  
//   async unassignVehicleFromBranch(branchId: number, vehicleId: number): Promise<{ message: string }> {
//     return serviceFetchAPI<{ message: string }>(
//       `/${branchId}/unassign-vehicle/${vehicleId}`,
//       { method: "DELETE" }
//     );
//   },
  
//   async createBranch(branch: Omit<Branch, "branchId">): Promise<Branch> {
//     return serviceFetchAPI<Branch>("", {
//       method: "POST",
//       body: JSON.stringify(branch),
//     });
//   },
  
//   async updateBranch(id: number, updates: Partial<Branch>): Promise<Branch> {
//     return serviceFetchAPI<Branch>(`/${id}`, {
//       method: "PUT",
//       body: JSON.stringify(updates),
//     });
//   },
  
//   async deleteBranch(id: number): Promise<void> {
//     await serviceFetchAPI<void>(`/${id}`, { method: "DELETE" });
//   },
  
//   async searchBranches(keyword: string): Promise<Branch[]> {
//     return serviceFetchAPI<Branch[]>(`/search?q=${encodeURIComponent(keyword)}`);
//   },
// };

// export default branchService;





// src/services/branchService.ts
import { fetchAPI } from "@/services/api";

const API_BASE_PATH = "/branches";

function serviceFetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
  const fullPath = `${API_BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
  return fetchAPI<T>(fullPath, options);
}

// Types/Interfaces
export interface Branch {
  branchId?: number;
  branchName: string;
  location: string;
  manager?: string;
  totalEmployees?: number;
  totalVehicles?: number;
  reportsOrNotes?: string;
  phone?: string;
  email?: string;
  status?: string;
}

export interface EmployeeDTO {
  employeeId?: number;
  firstName?: string;
  lastName?: string;
  email?: string;
  department?: string;
  jobTitle?: string;
  status?: string;
}

export interface VehicleDTO {
  vehicleId?: number;
  registrationNumber?: string;
  makeModel?: string;
  driverName?: string;
  status?: string;
}

export interface BranchWithDetails extends Branch {
  employees?: EmployeeDTO[];
  vehicles?: VehicleDTO[];
}

export const branchService = {
  // Read Operations
  async getAllBranches(): Promise<Branch[]> {
    return serviceFetchAPI<Branch[]>("");
  },

  async getBranchById(id: number): Promise<Branch> {
    return serviceFetchAPI<Branch>(`/${id}`);
  },

  async getBranchDetails(id: number): Promise<BranchWithDetails> {
    return serviceFetchAPI<BranchWithDetails>(`/${id}/details`);
  },

  async searchBranches(keyword: string): Promise<Branch[]> {
    return serviceFetchAPI<Branch[]>(`/search?q=${encodeURIComponent(keyword)}`);
  },

  // Write Operations
  async createBranch(branch: Omit<Branch, "branchId">): Promise<Branch> {
    return serviceFetchAPI<Branch>("", {
      method: "POST",
      body: JSON.stringify(branch),
    });
  },

  async updateBranch(id: number, updates: Partial<Branch>): Promise<Branch> {
    return serviceFetchAPI<Branch>(`/${id}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    });
  },

  async deleteBranch(id: number): Promise<void> {
    await serviceFetchAPI<void>(`/${id}`, {
      method: "DELETE",
    });
  },

  // Assignment Operations
  async assignEmployeeToBranch(branchId: number, employeeId: number): Promise<{ message: string }> {
    return serviceFetchAPI<{ message: string }>(
      `/${branchId}/assign-employee/${employeeId}`,
      { method: "POST" }
    );
  },

  async assignVehicleToBranch(branchId: number, vehicleId: number): Promise<{ message: string }> {
    return serviceFetchAPI<{ message: string }>(
      `/${branchId}/assign-vehicle/${vehicleId}`,
      { method: "POST" }
    );
  },

  async unassignEmployeeFromBranch(branchId: number, employeeId: number): Promise<{ message: string }> {
    return serviceFetchAPI<{ message: string }>(
      `/${branchId}/unassign-employee/${employeeId}`,
      { method: "DELETE" }
    );
  },

  async unassignVehicleFromBranch(branchId: number, vehicleId: number): Promise<{ message: string }> {
    return serviceFetchAPI<{ message: string }>(
      `/${branchId}/unassign-vehicle/${vehicleId}`,
      { method: "DELETE" }
    );
  },

  // Availability Operations
  async getAvailableEmployees(): Promise<EmployeeDTO[]> {
    return serviceFetchAPI<EmployeeDTO[]>("/available/employees");
  },

  async getAvailableVehicles(): Promise<VehicleDTO[]> {
    return serviceFetchAPI<VehicleDTO[]>("/available/vehicles");
  },
};

export default branchService;