// // // // import { fetchAPI } from "@/services/api";

// // // // // Branch Service - API Client for Branch Management
// // // // // Connects to Java backend for branch operations

// // // // const API_BASE_PATH = "/branches";

// // // // function serviceFetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
// // // //   const fullPath = `${API_BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
// // // //   return fetchAPI<T>(fullPath, options);
// // // // }

// // // // // ─── Types/Interfaces ─────────────────────────────────────────────────────

// // // // export interface Branch {
// // // //   branchId?: number;
// // // //   branchName: string;
// // // //   location: string;
// // // //   manager?: string;
// // // //   totalEmployees?: number;
// // // //   totalVehicles?: number;
// // // //   reportsOrNotes?: string;
// // // //   phone?: string;
// // // //   email?: string;
// // // //   status?: string;
// // // // }

// // // // export interface EmployeeDTO {
// // // //   employeeId?: number;
// // // //   firstName?: string;
// // // //   lastName?: string;
// // // //   email?: string;
// // // //   department?: string;
// // // //   jobTitle?: string;
// // // // }

// // // // export interface VehicleDTO {
// // // //   vehicleId?: number;
// // // //   registrationNumber?: string;
// // // //   makeModel?: string;
// // // //   driverName?: string;
// // // //   status?: string;
// // // // }

// // // // export interface BranchWithDetails extends Branch {
// // // //   employees?: EmployeeDTO[];
// // // //   vehicles?: VehicleDTO[];
// // // // }

// // // // // ─── Service Methods ──────────────────────────────────────────────────────

// // // // export const branchService = {
// // // //   // ─── Read Operations ────────────────────────────────────────────────────

// // // //   /**
// // // //    * Get all branches
// // // //    * GET /api/branches
// // // //    */
// // // //   async getAllBranches(): Promise<Branch[]> {
// // // //     return serviceFetchAPI<Branch[]>("");
// // // //   },

// // // //   /**
// // // //    * Get branch by ID
// // // //    * GET /api/branches/{id}
// // // //    */
// // // //   async getBranchById(id: number): Promise<Branch> {
// // // //     return serviceFetchAPI<Branch>(`/${id}`);
// // // //   },

// // // //   /**
// // // //    * Get branch details with employees and vehicles
// // // //    * GET /api/branches/{id}/details
// // // //    */
// // // //   async getBranchDetails(id: number): Promise<BranchWithDetails> {
// // // //     return serviceFetchAPI<BranchWithDetails>(`/${id}/details`);
// // // //   },

// // // //   /**
// // // //    * Search branches by keyword
// // // //    * GET /api/branches/search?q=keyword
// // // //    */
// // // //   async searchBranches(keyword: string): Promise<Branch[]> {
// // // //     return serviceFetchAPI<Branch[]>(`/search?q=${encodeURIComponent(keyword)}`);
// // // //   },

// // // //   // ─── Write Operations ──────────────────────────────────────────────────

// // // //   /**
// // // //    * Create a new branch
// // // //    * POST /api/branches
// // // //    */
// // // //   async createBranch(branch: Omit<Branch, "branchId">): Promise<Branch> {
// // // //     return serviceFetchAPI<Branch>("", {
// // // //       method: "POST",
// // // //       body: JSON.stringify(branch),
// // // //     });
// // // //   },

// // // //   /**
// // // //    * Update an existing branch
// // // //    * PUT /api/branches/{id}
// // // //    */
// // // //   async updateBranch(
// // // //     id: number,
// // // //     updates: Partial<Branch>
// // // //   ): Promise<Branch> {
// // // //     return serviceFetchAPI<Branch>(`/${id}`, {
// // // //       method: "PUT",
// // // //       body: JSON.stringify(updates),
// // // //     });
// // // //   },

// // // //   /**
// // // //    * Delete a branch
// // // //    * DELETE /api/branches/{id}
// // // //    */
// // // //   async deleteBranch(id: number): Promise<void> {
// // // //     await serviceFetchAPI<void>(`/${id}`, {
// // // //       method: "DELETE",
// // // //     });
// // // //   },

// // // //   // ─── Assignment Operations ─────────────────────────────────────────────

// // // //   /**
// // // //    * Assign employee to branch
// // // //    * POST /api/branches/{branchId}/assign-employee/{employeeId}
// // // //    */
// // // //   async assignEmployeeToBranch(
// // // //     branchId: number,
// // // //     employeeId: number
// // // //   ): Promise<{ message: string }> {
// // // //     return serviceFetchAPI<{ message: string }>(
// // // //       `/${branchId}/assign-employee/${employeeId}`,
// // // //       {
// // // //         method: "POST",
// // // //       }
// // // //     );
// // // //   },

// // // //   /**
// // // //    * Assign vehicle to branch
// // // //    * POST /api/branches/{branchId}/assign-vehicle/{vehicleId}
// // // //    */
// // // //   async assignVehicleToBranch(
// // // //     branchId: number,
// // // //     vehicleId: number
// // // //   ): Promise<{ message: string }> {
// // // //     return serviceFetchAPI<{ message: string }>(
// // // //       `/${branchId}/assign-vehicle/${vehicleId}`,
// // // //       {
// // // //         method: "POST",
// // // //       }
// // // //     );
// // // //   },

// // // //   /**
// // // //    * Unassign employee from branch
// // // //    * DELETE /api/branches/{branchId}/unassign-employee/{employeeId}
// // // //    */
// // // //   async unassignEmployeeFromBranch(
// // // //     branchId: number,
// // // //     employeeId: number
// // // //   ): Promise<{ message: string }> {
// // // //     return serviceFetchAPI<{ message: string }>(
// // // //       `/${branchId}/unassign-employee/${employeeId}`,
// // // //       {
// // // //         method: "DELETE",
// // // //       }
// // // //     );
// // // //   },

// // // //   /**
// // // //    * Unassign vehicle from branch
// // // //    * DELETE /api/branches/{branchId}/unassign-vehicle/{vehicleId}
// // // //    */
// // // //   async unassignVehicleFromBranch(
// // // //     branchId: number,
// // // //     vehicleId: number
// // // //   ): Promise<{ message: string }> {
// // // //     return serviceFetchAPI<{ message: string }>(
// // // //       `/${branchId}/unassign-vehicle/${vehicleId}`,
// // // //       {
// // // //         method: "DELETE",
// // // //       }
// // // //     );
// // // //   },

// // // //   // ─── Availability Operations ───────────────────────────────────────────

// // // //   /**
// // // //    * Get available employees (not assigned to any branch)
// // // //    * GET /api/branches/available/employees
// // // //    */
// // // //   async getAvailableEmployees(): Promise<EmployeeDTO[]> {
// // // //     return serviceFetchAPI<EmployeeDTO[]>("/available/employees");
// // // //   },

// // // //   /**
// // // //    * Get available vehicles (not assigned to any branch)
// // // //    * GET /api/branches/available/vehicles
// // // //    */
// // // //   async getAvailableVehicles(): Promise<VehicleDTO[]> {
// // // //     return serviceFetchAPI<VehicleDTO[]>("/available/vehicles");
// // // //   },
// // // // };

// // // // export default branchService;



// // // // src/services/branchService.ts
// // // import { fetchAPI } from "@/services/api";

// // // const API_BASE_PATH = "/branches";

// // // // Helper to get auth token from localStorage
// // // const getAuthToken = (): string | null => {
// // //   return localStorage.getItem("token") || sessionStorage.getItem("token");
// // // };

// // // function serviceFetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
// // //   const fullPath = `${API_BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
  
// // //   // Get token and add to headers
// // //   const token = getAuthToken();
// // //   const headers: HeadersInit = {
// // //     "Content-Type": "application/json",
// // //     ...(options?.headers || {}),
// // //   };
  
// // //   if (token) {
// // //     headers["Authorization"] = `Bearer ${token}`;
// // //   }
  
// // //   const authOptions: RequestInit = {
// // //     ...options,
// // //     headers,
// // //   };
  
// // //   return fetchAPI<T>(fullPath, authOptions);
// // // }

// // // // Rest of your service remains the same...
// // // export const branchService = {
// // //   async getAllBranches(): Promise<Branch[]> {
// // //     return serviceFetchAPI<Branch[]>("");
// // //   },
  
// // //   async getBranchById(id: number): Promise<Branch> {
// // //     return serviceFetchAPI<Branch>(`/${id}`);
// // //   },
  
// // //   async getBranchDetails(id: number): Promise<BranchWithDetails> {
// // //     return serviceFetchAPI<BranchWithDetails>(`/${id}/details`);
// // //   },
  
// // //   async getAvailableEmployees(): Promise<EmployeeDTO[]> {
// // //     return serviceFetchAPI<EmployeeDTO[]>("/available/employees");
// // //   },
  
// // //   async getAvailableVehicles(): Promise<VehicleDTO[]> {
// // //     return serviceFetchAPI<VehicleDTO[]>("/available/vehicles");
// // //   },
  
// // //   async assignEmployeeToBranch(branchId: number, employeeId: number): Promise<{ message: string }> {
// // //     return serviceFetchAPI<{ message: string }>(
// // //       `/${branchId}/assign-employee/${employeeId}`,
// // //       { method: "POST" }
// // //     );
// // //   },
  
// // //   async assignVehicleToBranch(branchId: number, vehicleId: number): Promise<{ message: string }> {
// // //     return serviceFetchAPI<{ message: string }>(
// // //       `/${branchId}/assign-vehicle/${vehicleId}`,
// // //       { method: "POST" }
// // //     );
// // //   },
  
// // //   async unassignEmployeeFromBranch(branchId: number, employeeId: number): Promise<{ message: string }> {
// // //     return serviceFetchAPI<{ message: string }>(
// // //       `/${branchId}/unassign-employee/${employeeId}`,
// // //       { method: "DELETE" }
// // //     );
// // //   },
  
// // //   async unassignVehicleFromBranch(branchId: number, vehicleId: number): Promise<{ message: string }> {
// // //     return serviceFetchAPI<{ message: string }>(
// // //       `/${branchId}/unassign-vehicle/${vehicleId}`,
// // //       { method: "DELETE" }
// // //     );
// // //   },
  
// // //   async createBranch(branch: Omit<Branch, "branchId">): Promise<Branch> {
// // //     return serviceFetchAPI<Branch>("", {
// // //       method: "POST",
// // //       body: JSON.stringify(branch),
// // //     });
// // //   },
  
// // //   async updateBranch(id: number, updates: Partial<Branch>): Promise<Branch> {
// // //     return serviceFetchAPI<Branch>(`/${id}`, {
// // //       method: "PUT",
// // //       body: JSON.stringify(updates),
// // //     });
// // //   },
  
// // //   async deleteBranch(id: number): Promise<void> {
// // //     await serviceFetchAPI<void>(`/${id}`, { method: "DELETE" });
// // //   },
  
// // //   async searchBranches(keyword: string): Promise<Branch[]> {
// // //     return serviceFetchAPI<Branch[]>(`/search?q=${encodeURIComponent(keyword)}`);
// // //   },
// // // };

// // // export default branchService;




// // // src/services/branchService.ts
// // import { publicApi } from './api';

// // export interface Branch {
// //   branchId?: number;
// //   branchName: string;
// //   branchCode?: string;
// //   location?: string;
// //   manager?: string;
// //   totalEmployees?: number;
// //   totalVehicles?: number;
// //   reportsOrNotes?: string;
// //   phone?: string;
// //   email?: string;
// //   status?: string;
// // }

// // export interface BranchWithDetails extends Branch {
// //   employees?: EmployeeDTO[];
// //   vehicles?: VehicleDTO[];
// // }

// // export interface EmployeeDTO {
// //   employeeId: number;
// //   firstName: string;
// //   lastName: string;
// //   email: string;
// //   department?: string;
// //   jobTitle?: string;
// //   status?: string;
// //   profilePicture?: string;
// // }

// // export interface VehicleDTO {
// //   vehicleId: number;
// //   registrationNumber: string;
// //   makeModel?: string;
// //   driverName?: string;
// //   status?: string;
// // }

// // const branchService = {
// //   // Public endpoints (no authentication needed)
// //   async getAllBranches(): Promise<Branch[]> {
// //     try {
// //       console.log('Fetching all branches (public API - NO AUTH)...');
// //       const response = await publicApi.get('/branches');
// //       console.log('Branches response:', response.data);
// //       return response.data || [];
// //     } catch (error: any) {
// //       console.error('Error fetching branches:', error);
// //       if (error.response?.status === 401) {
// //         throw new Error('Branches endpoint requires authentication. Please check backend configuration.');
// //       }
// //       throw new Error(error.response?.data?.message || 'Failed to fetch branches');
// //     }
// //   },

// //   async getBranchDetails(branchId: number): Promise<BranchWithDetails> {
// //     try {
// //       console.log('Fetching branch details (public API - NO AUTH)...');
// //       const response = await publicApi.get(`/branches/${branchId}/details`);
// //       return response.data;
// //     } catch (error: any) {
// //       console.error('Error fetching branch details:', error);
// //       throw new Error(error.response?.data?.message || 'Failed to fetch branch details');
// //     }
// //   },

// //   // Protected endpoints (need authentication)
// //   async createBranch(branch: Branch): Promise<Branch> {
// //     try {
// //       const { default: api } = await import('./api');
// //       const response = await api.post('/branches', branch);
// //       return response.data;
// //     } catch (error: any) {
// //       console.error('Error creating branch:', error);
// //       throw new Error(error.response?.data?.message || 'Failed to create branch');
// //     }
// //   },

// //   async updateBranch(branchId: number, branch: Branch): Promise<Branch> {
// //     try {
// //       const { default: api } = await import('./api');
// //       const response = await api.put(`/branches/${branchId}`, branch);
// //       return response.data;
// //     } catch (error: any) {
// //       console.error('Error updating branch:', error);
// //       throw new Error(error.response?.data?.message || 'Failed to update branch');
// //     }
// //   },

// //   async deleteBranch(branchId: number): Promise<void> {
// //     try {
// //       const { default: api } = await import('./api');
// //       await api.delete(`/branches/${branchId}`);
// //     } catch (error: any) {
// //       console.error('Error deleting branch:', error);
// //       throw new Error(error.response?.data?.message || 'Failed to delete branch');
// //     }
// //   },

// //   async getAvailableEmployees(): Promise<EmployeeDTO[]> {
// //     try {
// //       const { default: api } = await import('./api');
// //       const response = await api.get('/branches/available/employees');
// //       return response.data || [];
// //     } catch (error: any) {
// //       console.error('Error fetching available employees:', error);
// //       return [];
// //     }
// //   },

// //   async getAvailableVehicles(): Promise<VehicleDTO[]> {
// //     try {
// //       const { default: api } = await import('./api');
// //       const response = await api.get('/branches/available/vehicles');
// //       return response.data || [];
// //     } catch (error: any) {
// //       console.error('Error fetching available vehicles:', error);
// //       return [];
// //     }
// //   },

// //   async assignEmployeeToBranch(branchId: number, employeeId: number): Promise<string> {
// //     try {
// //       const { default: api } = await import('./api');
// //       const response = await api.post(`/branches/${branchId}/assign-employee/${employeeId}`);
// //       return response.data;
// //     } catch (error: any) {
// //       console.error('Error assigning employee:', error);
// //       throw new Error(error.response?.data?.message || 'Failed to assign employee');
// //     }
// //   },

// //   async assignVehicleToBranch(branchId: number, vehicleId: number): Promise<string> {
// //     try {
// //       const { default: api } = await import('./api');
// //       const response = await api.post(`/branches/${branchId}/assign-vehicle/${vehicleId}`);
// //       return response.data;
// //     } catch (error: any) {
// //       console.error('Error assigning vehicle:', error);
// //       throw new Error(error.response?.data?.message || 'Failed to assign vehicle');
// //     }
// //   },

// //   async unassignEmployeeFromBranch(branchId: number, employeeId: number): Promise<string> {
// //     try {
// //       const { default: api } = await import('./api');
// //       const response = await api.delete(`/branches/${branchId}/unassign-employee/${employeeId}`);
// //       return response.data;
// //     } catch (error: any) {
// //       console.error('Error unassigning employee:', error);
// //       throw new Error(error.response?.data?.message || 'Failed to unassign employee');
// //     }
// //   },

// //   async unassignVehicleFromBranch(branchId: number, vehicleId: number): Promise<string> {
// //     try {
// //       const { default: api } = await import('./api');
// //       const response = await api.delete(`/branches/${branchId}/unassign-vehicle/${vehicleId}`);
// //       return response.data;
// //     } catch (error: any) {
// //       console.error('Error unassigning vehicle:', error);
// //       throw new Error(error.response?.data?.message || 'Failed to unassign vehicle');
// //     }
// //   },
// // };

// // export default branchService;


// // src/services/branchService.ts
// import api from './api'; // Use the authenticated API instead of publicApi

// export interface Branch {
//   branchId?: number;
//   branchName: string;
//   branchCode?: string;
//   location?: string;
//   manager?: string;
//   totalEmployees?: number;
//   totalVehicles?: number;
//   reportsOrNotes?: string;
//   phone?: string;
//   email?: string;
//   status?: string;
// }

// export interface BranchWithDetails extends Branch {
//   employees?: EmployeeDTO[];
//   vehicles?: VehicleDTO[];
// }

// export interface EmployeeDTO {
//   employeeId: number;
//   firstName: string;
//   lastName: string;
//   email: string;
//   department?: string;
//   jobTitle?: string;
//   status?: string;
//   profilePicture?: string;
//   phoneNumber1?: string;
//   dateOfBirth?: string;
//   startDate?: string;
//   employmentType?: string;
//   basicSalary?: number;
//   nextOfKinName?: string;
//   nextOfKinRelationship?: string;
//   nextOfKinPhone?: string;
// }

// export interface VehicleDTO {
//   vehicleId: number;
//   registrationNumber: string;
//   makeModel?: string;
//   driverName?: string;
//   status?: string;
// }

// const branchService = {
//   // Get all branches (authenticated)
//   async getAllBranches(): Promise<Branch[]> {
//     try {
//       console.log('Fetching all branches (authenticated)...');
//       const response = await api.get('/branches');
//       console.log('Branches response:', response.data);
//       return response.data || [];
//     } catch (error: any) {
//       console.error('Error fetching branches:', error);
//       // Return fallback data if API fails (for development)
//       console.log('Using fallback branch data');
//       return [
//         { branchId: 1, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
//         { branchId: 2, branchName: "Nyamirambo", branchCode: "KGL-002", location: "Kigali City", status: "Active" },
//         { branchId: 3, branchName: "Musanze", branchCode: "NOR-001", location: "Northern Province", status: "Active" },
//         { branchId: 4, branchName: "Rubavu", branchCode: "WST-001", location: "Western Province", status: "Active" },
//       ];
//     }
//   },

//   // Get branch details (authenticated)
//   async getBranchDetails(branchId: number): Promise<BranchWithDetails> {
//     try {
//       console.log(`Fetching branch details for ${branchId}...`);
//       const response = await api.get(`/branches/${branchId}`);
//       return response.data;
//     } catch (error: any) {
//       console.error('Error fetching branch details:', error);
//       throw new Error(error.response?.data?.message || 'Failed to fetch branch details');
//     }
//   },

//   // Create branch (authenticated - admin only)
//   async createBranch(branch: Branch): Promise<Branch> {
//     try {
//       const response = await api.post('/branches', branch);
//       return response.data;
//     } catch (error: any) {
//       console.error('Error creating branch:', error);
//       throw new Error(error.response?.data?.message || 'Failed to create branch');
//     }
//   },

//   // Update branch (authenticated - admin only)
//   async updateBranch(branchId: number, branch: Branch): Promise<Branch> {
//     try {
//       const response = await api.put(`/branches/${branchId}`, branch);
//       return response.data;
//     } catch (error: any) {
//       console.error('Error updating branch:', error);
//       throw new Error(error.response?.data?.message || 'Failed to update branch');
//     }
//   },

//   // Delete branch (authenticated - admin only)
//   async deleteBranch(branchId: number): Promise<void> {
//     try {
//       await api.delete(`/branches/${branchId}`);
//     } catch (error: any) {
//       console.error('Error deleting branch:', error);
//       throw new Error(error.response?.data?.message || 'Failed to delete branch');
//     }
//   },

//   // Get available employees (not assigned to any branch)
//   async getAvailableEmployees(): Promise<EmployeeDTO[]> {
//     try {
//       const response = await api.get('/branches/available/employees');
//       return response.data || [];
//     } catch (error: any) {
//       console.error('Error fetching available employees:', error);
//       return [];
//     }
//   },

//   // Get available vehicles (not assigned to any branch)
//   async getAvailableVehicles(): Promise<VehicleDTO[]> {
//     try {
//       const response = await api.get('/branches/available/vehicles');
//       return response.data || [];
//     } catch (error: any) {
//       console.error('Error fetching available vehicles:', error);
//       return [];
//     }
//   },

//   // Assign employee to branch
//   async assignEmployeeToBranch(branchId: number, employeeId: number): Promise<string> {
//     try {
//       const response = await api.post(`/branches/${branchId}/assign-employee/${employeeId}`);
//       return response.data;
//     } catch (error: any) {
//       console.error('Error assigning employee:', error);
//       throw new Error(error.response?.data?.message || 'Failed to assign employee');
//     }
//   },

//   // Assign vehicle to branch
//   async assignVehicleToBranch(branchId: number, vehicleId: number): Promise<string> {
//     try {
//       const response = await api.post(`/branches/${branchId}/assign-vehicle/${vehicleId}`);
//       return response.data;
//     } catch (error: any) {
//       console.error('Error assigning vehicle:', error);
//       throw new Error(error.response?.data?.message || 'Failed to assign vehicle');
//     }
//   },

//   // Unassign employee from branch
//   async unassignEmployeeFromBranch(branchId: number, employeeId: number): Promise<string> {
//     try {
//       const response = await api.delete(`/branches/${branchId}/unassign-employee/${employeeId}`);
//       return response.data;
//     } catch (error: any) {
//       console.error('Error unassigning employee:', error);
//       throw new Error(error.response?.data?.message || 'Failed to unassign employee');
//     }
//   },

//   // Unassign vehicle from branch
//   async unassignVehicleFromBranch(branchId: number, vehicleId: number): Promise<string> {
//     try {
//       const response = await api.delete(`/branches/${branchId}/unassign-vehicle/${vehicleId}`);
//       return response.data;
//     } catch (error: any) {
//       console.error('Error unassigning vehicle:', error);
//       throw new Error(error.response?.data?.message || 'Failed to unassign vehicle');
//     }
//   },
// };

// export default branchService;



// src/services/branchService.ts
import api from './api';

export interface Branch {
  branchId?: number;
  branchName: string;
  branchCode?: string;
  location?: string;
  manager?: string;
  totalEmployees?: number;
  totalVehicles?: number;
  reportsOrNotes?: string;
  phone?: string;
  email?: string;
  status?: string;
  province?: string;
}

export interface BranchWithDetails extends Branch {
  employees?: EmployeeDTO[];
  vehicles?: VehicleDTO[];
}

export interface EmployeeDTO {
  employeeId: number;
  firstName: string;
  lastName: string;
  email: string;
  department?: string;
  jobTitle?: string;
  status?: string;
  profilePicture?: string;
  phoneNumber1?: string;
  dateOfBirth?: string;
  startDate?: string;
  employmentType?: string;
  basicSalary?: number;
  nextOfKinName?: string;
  nextOfKinRelationship?: string;
  nextOfKinPhone?: string;
}

export interface VehicleDTO {
  vehicleId: number;
  registrationNumber: string;
  makeModel?: string;
  driverName?: string;
  status?: string;
}

// ─── All RITCO Branches Data with CORRECT IDs matching database ───────────
export const ALL_BRANCHES: Branch[] = [
  { branchId: 1, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", province: "Kigali City", status: "Active" },
  { branchId: 2, branchName: "Nyamirambo", branchCode: "KGL-002", location: "Kigali City", province: "Kigali City", status: "Active" },
  { branchId: 3, branchName: "Nyanza–Kicukiro", branchCode: "KGL-003", location: "Kigali City", province: "Kigali City", status: "Active" },
  { branchId: 4, branchName: "Musanze", branchCode: "NOR-001", location: "Northern Province", province: "Northern Province", status: "Active" },
  { branchId: 5, branchName: "Gicumbi", branchCode: "NOR-002", location: "Northern Province", province: "Northern Province", status: "Active" },
  { branchId: 6, branchName: "Base", branchCode: "NOR-003", location: "Northern Province", province: "Northern Province", status: "Active" },
  { branchId: 7, branchName: "Mukamira", branchCode: "NOR-004", location: "Northern Province", province: "Northern Province", status: "Active" },
  { branchId: 8, branchName: "Rubavu", branchCode: "WST-001", location: "Western Province", province: "Western Province", status: "Active" },
  { branchId: 9, branchName: "Karongi", branchCode: "WST-002", location: "Western Province", province: "Western Province", status: "Active" },
  { branchId: 10, branchName: "Ngororero", branchCode: "WST-003", location: "Western Province", province: "Western Province", status: "Active" },
  { branchId: 11, branchName: "Rusizi", branchCode: "WST-004", location: "Western Province", province: "Western Province", status: "Active" },
  { branchId: 12, branchName: "Nyamasheke", branchCode: "WST-005", location: "Western Province", province: "Western Province", status: "Active" },
  { branchId: 13, branchName: "Muhanga", branchCode: "STH-001", location: "Southern Province", province: "Southern Province", status: "Active" },
  { branchId: 14, branchName: "Ruhango", branchCode: "STH-002", location: "Southern Province", province: "Southern Province", status: "Active" },
  { branchId: 15, branchName: "Nyanza", branchCode: "STH-003", location: "Southern Province", province: "Southern Province", status: "Active" },
  { branchId: 16, branchName: "Huye", branchCode: "STH-004", location: "Southern Province", province: "Southern Province", status: "Active" },
  { branchId: 17, branchName: "Nyamagabe", branchCode: "STH-005", location: "Southern Province", province: "Southern Province", status: "Active" },
  { branchId: 18, branchName: "Kamembe", branchCode: "STH-006", location: "Southern Province", province: "Southern Province", status: "Active" },
  { branchId: 19, branchName: "Rwamagana", branchCode: "EST-001", location: "Eastern Province", province: "Eastern Province", status: "Active" },
  { branchId: 20, branchName: "Kayonza", branchCode: "EST-002", location: "Eastern Province", province: "Eastern Province", status: "Active" },
  { branchId: 21, branchName: "Kagitumba", branchCode: "EST-003", location: "Eastern Province", province: "Eastern Province", status: "Active" },
  { branchId: 22, branchName: "Nyagatare", branchCode: "EST-004", location: "Eastern Province", province: "Eastern Province", status: "Active" },
  { branchId: 23, branchName: "Rusumo", branchCode: "EST-005", location: "Eastern Province", province: "Eastern Province", status: "Active" },
];

// Province configuration
export const PROVINCE_ICONS: Record<string, string> = {
  "Kigali City": "🏙️",
  "Northern Province": "🌄",
  "Western Province": "🌊",
  "Southern Province": "🌾",
  "Eastern Province": "🌅",
};

export const PROVINCE_ORDER = [
  "Kigali City",
  "Northern Province",
  "Western Province",
  "Southern Province",
  "Eastern Province",
];

// Helper functions
export const getProvince = (branchName: string): string => {
  const branch = ALL_BRANCHES.find(b => b.branchName === branchName);
  return branch?.province || "Other";
};

export const getBranchCode = (branchName: string): string => {
  const branch = ALL_BRANCHES.find(b => b.branchName === branchName);
  return branch?.branchCode || "";
};

// Group branches by province
export const BRANCHES_BY_PROVINCE: Record<string, typeof ALL_BRANCHES> = {};
ALL_BRANCHES.forEach(branch => {
  const province = branch.province || "Other";
  if (!BRANCHES_BY_PROVINCE[province]) BRANCHES_BY_PROVINCE[province] = [];
  BRANCHES_BY_PROVINCE[province].push(branch);
});

const branchService = {
  async getAllBranches(): Promise<Branch[]> {
    console.log('📦 Returning all RITCO branches:', ALL_BRANCHES.length);
    return ALL_BRANCHES;
  },

  async getBranchesByProvince(): Promise<Record<string, Branch[]>> {
    return BRANCHES_BY_PROVINCE;
  },

  async getBranchById(branchId: number): Promise<Branch | undefined> {
    return ALL_BRANCHES.find(b => b.branchId === branchId);
  },

  async getBranchDetails(branchId: number): Promise<BranchWithDetails> {
    const branch = ALL_BRANCHES.find(b => b.branchId === branchId);
    if (!branch) throw new Error('Branch not found');
    return { ...branch, employees: [], vehicles: [] };
  },

  async createBranch(branch: Branch): Promise<Branch> {
    try {
      const response = await api.post('/branches', branch);
      return response.data;
    } catch (error: any) {
      console.error('Error creating branch:', error);
      throw new Error(error.response?.data?.message || 'Failed to create branch');
    }
  },

  async updateBranch(branchId: number, branch: Branch): Promise<Branch> {
    try {
      const response = await api.put(`/branches/${branchId}`, branch);
      return response.data;
    } catch (error: any) {
      console.error('Error updating branch:', error);
      throw new Error(error.response?.data?.message || 'Failed to update branch');
    }
  },

  async deleteBranch(branchId: number): Promise<void> {
    try {
      await api.delete(`/branches/${branchId}`);
    } catch (error: any) {
      console.error('Error deleting branch:', error);
      throw new Error(error.response?.data?.message || 'Failed to delete branch');
    }
  },

  async getAvailableEmployees(): Promise<EmployeeDTO[]> {
    try {
      const response = await api.get('/branches/available/employees');
      return response.data || [];
    } catch (error: any) {
      console.error('Error fetching available employees:', error);
      return [];
    }
  },

  async getAvailableVehicles(): Promise<VehicleDTO[]> {
    try {
      const response = await api.get('/branches/available/vehicles');
      return response.data || [];
    } catch (error: any) {
      console.error('Error fetching available vehicles:', error);
      return [];
    }
  },

  async assignEmployeeToBranch(branchId: number, employeeId: number): Promise<string> {
    try {
      const response = await api.post(`/branches/${branchId}/assign-employee/${employeeId}`);
      return response.data;
    } catch (error: any) {
      console.error('Error assigning employee:', error);
      throw new Error(error.response?.data?.message || 'Failed to assign employee');
    }
  },

  async assignVehicleToBranch(branchId: number, vehicleId: number): Promise<string> {
    try {
      const response = await api.post(`/branches/${branchId}/assign-vehicle/${vehicleId}`);
      return response.data;
    } catch (error: any) {
      console.error('Error assigning vehicle:', error);
      throw new Error(error.response?.data?.message || 'Failed to assign vehicle');
    }
  },

  async unassignEmployeeFromBranch(branchId: number, employeeId: number): Promise<string> {
    try {
      const response = await api.delete(`/branches/${branchId}/unassign-employee/${employeeId}`);
      return response.data;
    } catch (error: any) {
      console.error('Error unassigning employee:', error);
      throw new Error(error.response?.data?.message || 'Failed to unassign employee');
    }
  },

  async unassignVehicleFromBranch(branchId: number, vehicleId: number): Promise<string> {
    try {
      const response = await api.delete(`/branches/${branchId}/unassign-vehicle/${vehicleId}`);
      return response.data;
    } catch (error: any) {
      console.error('Error unassigning vehicle:', error);
      throw new Error(error.response?.data?.message || 'Failed to unassign vehicle');
    }
  },
};

export default branchService;