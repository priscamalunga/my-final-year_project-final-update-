
// // // src/services/employeeService.ts
// // import api from './api';

// // export interface Employee {
// //   employeeId: number;
// //   firstName: string;
// //   lastName: string;
// //   middleName?: string;
// //   email: string;
// //   phoneNumber1?: string;
// //   phoneNumber2?: string;
// //   gender?: string;
// //   dateOfBirth?: string;
// //   department?: string;
// //   jobTitle?: string;
// //   startDate?: string;
// //   employmentType?: string;
// //   basicSalary?: number;
// //   allowances?: number;
// //   deductions?: number;
// //   nationalId?: string;
// //   employeeCode?: string;
// //   profilePicture?: string;
// //   cityOfResidence?: string;
// //   residentialAddress?: string;
// //   nextOfKinName?: string;
// //   nextOfKinRelationship?: string;
// //   nextOfKinPhone?: string;
// //   nextOfKinAddress?: string;
// //   status?: string;
// //   branchId?: number;
// //   branchName?: string;
// //   assignedVehicleId?: number;
// //   vehicleRegistrationNumber?: string;
// // }

// // export interface CreateEmployeeRequest {
// //   firstName: string;
// //   lastName: string;
// //   middleName?: string;
// //   email: string;
// //   phoneNumber1?: string;
// //   phoneNumber2?: string;
// //   gender?: string;
// //   dateOfBirth?: string;
// //   jobTitle?: string;
// //   department?: string;
// //   employmentType?: string;
// //   startDate?: string;
// //   basicSalary?: number;
// //   allowances?: number;
// //   deductions?: number;
// //   nationalId?: string;
// //   employeeCode?: string;
// //   profilePicture?: string;
// //   cityOfResidence?: string;
// //   residentialAddress?: string;
// //   nextOfKinName?: string;
// //   nextOfKinRelationship?: string;
// //   nextOfKinPhone?: string;
// //   nextOfKinAddress?: string;
// //   branchId?: number;
// // }

// // const employeeService = {
// //   async getAllEmployees(): Promise<Employee[]> {
// //     try {
// //       // baseURL is already http://localhost:8080/api, so just /employees
// //       const response = await api.get('/employees');
// //       if (response.data?.success && Array.isArray(response.data?.data)) return response.data.data;
// //       if (Array.isArray(response.data)) return response.data;
// //       if (Array.isArray(response.data?.data)) return response.data.data;
// //       return [];
// //     } catch (error) {
// //       console.error('Failed to fetch employees:', error);
// //       throw error;
// //     }
// //   },

// //   async getEmployeeById(id: number): Promise<Employee> {
// //     try {
// //       const response = await api.get(`/employees/${id}`);
// //       if (response.data?.success && response.data?.data) return response.data.data;
// //       return response.data;
// //     } catch (error) {
// //       console.error(`Failed to fetch employee ${id}:`, error);
// //       throw error;
// //     }
// //   },

// //   async getEmployeeCounts(): Promise<{ total: number; active: number; onLeave: number }> {
// //     try {
// //       const response = await api.get('/employees/count');
// //       if (response.data?.success) {
// //         return {
// //           total: response.data.total || 0,
// //           active: response.data.active || 0,
// //           onLeave: response.data.onLeave || 0,
// //         };
// //       }
// //       return { total: 0, active: 0, onLeave: 0 };
// //     } catch {
// //       return { total: 0, active: 0, onLeave: 0 };
// //     }
// //   },

// //   async createEmployee(employeeData: CreateEmployeeRequest): Promise<Employee> {
// //     try {
// //       const response = await api.post('/employees', employeeData);
// //       if (response.data?.success) {
// //         return response.data.data || response.data;
// //       }
// //       if (response.data?.employeeId) return response.data;
// //       throw new Error(response.data?.message || 'Failed to create employee');
// //     } catch (error: unknown) {
// //       const err = error as { response?: { data?: { message?: string } }; message?: string };
// //       throw new Error(err.response?.data?.message || err.message || 'Failed to create employee');
// //     }
// //   },

// //   async updateEmployee(id: number, employeeData: Partial<Employee>): Promise<Employee> {
// //     try {
// //       const response = await api.put(`/employees/${id}`, employeeData);
// //       if (response.data?.success) {
// //         return response.data.data || response.data;
// //       }
// //       if (response.data?.employeeId) return response.data;
// //       throw new Error(response.data?.message || 'Failed to update employee');
// //     } catch (error: unknown) {
// //       const err = error as { response?: { data?: { message?: string } }; message?: string };
// //       throw new Error(err.response?.data?.message || err.message || 'Failed to update employee');
// //     }
// //   },

// //   async deleteEmployee(id: number): Promise<void> {
// //     try {
// //       await api.delete(`/employees/${id}`);
// //     } catch (error: unknown) {
// //       const err = error as { response?: { data?: { message?: string } }; message?: string };
// //       throw new Error(err.response?.data?.message || err.message || 'Failed to delete employee');
// //     }
// //   },

// //   async searchEmployees(keyword: string): Promise<Employee[]> {
// //     try {
// //       const response = await api.get(`/employees/search?keyword=${encodeURIComponent(keyword)}`);
// //       if (response.data?.success && response.data?.data) return response.data.data;
// //       if (Array.isArray(response.data)) return response.data;
// //       return [];
// //     } catch {
// //       return [];
// //     }
// //   },

// //   async getEmployeesByBranch(branchId: number): Promise<Employee[]> {
// //     try {
// //       const response = await api.get(`/employees/branch/${branchId}`);
// //       if (response.data?.success && response.data?.data) return response.data.data;
// //       if (Array.isArray(response.data)) return response.data;
// //       return [];
// //     } catch {
// //       return [];
// //     }
// //   },
// // };

// // export default employeeService;


// // src/services/employeeService.ts
// import api from './api';

// export interface Employee {
//   employeeId: number;
//   firstName: string;
//   lastName: string;
//   middleName?: string;
//   email: string;
//   phoneNumber1?: string;
//   phoneNumber2?: string;
//   gender?: string;
//   dateOfBirth?: string;
//   department?: string;
//   jobTitle?: string;
//   startDate?: string;
//   employmentType?: string;
//   basicSalary?: number;
//   allowances?: number;
//   deductions?: number;
//   nationalId?: string;
//   employeeCode?: string;
//   profilePicture?: string;
//   cityOfResidence?: string;
//   residentialAddress?: string;
//   nextOfKinName?: string;
//   nextOfKinRelationship?: string;
//   nextOfKinPhone?: string;
//   nextOfKinAddress?: string;
//   status?: string;
//   branchId?: number;
//   branchName?: string;
//   assignedVehicleId?: number;
//   vehicleRegistrationNumber?: string;
// }

// export interface CreateEmployeeRequest {
//   firstName: string;
//   lastName: string;
//   middleName?: string;
//   email: string;
//   phoneNumber1?: string;
//   phoneNumber2?: string;
//   gender?: string;
//   dateOfBirth?: string;
//   jobTitle?: string;
//   department?: string;
//   employmentType?: string;
//   startDate?: string;
//   basicSalary?: number;
//   allowances?: number;
//   deductions?: number;
//   nationalId?: string;
//   employeeCode?: string;
//   profilePicture?: string;
//   cityOfResidence?: string;
//   residentialAddress?: string;
//   nextOfKinName?: string;
//   nextOfKinRelationship?: string;
//   nextOfKinPhone?: string;
//   nextOfKinAddress?: string;
//   branchId?: number;
// }

// const employeeService = {
//   async getAllEmployees(): Promise<Employee[]> {
//     try {
//       const response = await api.get('/employees');
//       if (response.data?.success && Array.isArray(response.data?.data)) return response.data.data;
//       if (Array.isArray(response.data)) return response.data;
//       if (Array.isArray(response.data?.data)) return response.data.data;
//       return [];
//     } catch (error) {
//       console.error('Failed to fetch employees:', error);
//       throw error;
//     }
//   },

//   async getEmployeeById(id: number): Promise<Employee> {
//     try {
//       const response = await api.get(`/employees/${id}`);
//       if (response.data?.success && response.data?.data) return response.data.data;
//       return response.data;
//     } catch (error) {
//       console.error(`Failed to fetch employee ${id}:`, error);
//       throw error;
//     }
//   },

//   async getEmployeeCounts(): Promise<{ total: number; active: number; onLeave: number }> {
//     try {
//       const response = await api.get('/employees/count');
//       if (response.data?.success) {
//         return {
//           total: response.data.total || 0,
//           active: response.data.active || 0,
//           onLeave: response.data.onLeave || 0,
//         };
//       }
//       return { total: 0, active: 0, onLeave: 0 };
//     } catch {
//       return { total: 0, active: 0, onLeave: 0 };
//     }
//   },

//   async createEmployee(employeeData: CreateEmployeeRequest): Promise<Employee> {
//     try {
//       console.log("Creating employee with data:", employeeData);
//       const response = await api.post('/employees', employeeData);
//       console.log("Create employee response:", response.data);
      
//       if (response.data?.success) {
//         const newEmployee = response.data.data || response.data;
        
//         // If branchId was provided, assign the employee to that branch
//         if (employeeData.branchId && newEmployee.employeeId) {
//           try {
//             console.log(`Assigning employee ${newEmployee.employeeId} to branch ${employeeData.branchId}`);
//             const { default: branchService } = await import('./branchService');
//             await branchService.assignEmployeeToBranch(employeeData.branchId, newEmployee.employeeId);
//             console.log("Employee assigned to branch successfully");
//           } catch (assignError) {
//             console.error("Failed to assign employee to branch:", assignError);
//             // Don't throw - employee was created but assignment failed
//           }
//         }
        
//         return newEmployee;
//       }
//       if (response.data?.employeeId) return response.data;
//       throw new Error(response.data?.message || 'Failed to create employee');
//     } catch (error: unknown) {
//       const err = error as { response?: { data?: { message?: string } }; message?: string };
//       console.error("Create employee error:", err);
//       throw new Error(err.response?.data?.message || err.message || 'Failed to create employee');
//     }
//   },

//   async updateEmployee(id: number, employeeData: Partial<Employee>): Promise<Employee> {
//     try {
//       console.log(`Updating employee ${id} with data:`, employeeData);
//       const response = await api.put(`/employees/${id}`, employeeData);
      
//       if (response.data?.success) {
//         const updatedEmployee = response.data.data || response.data;
        
//         // If branchId changed, update branch assignment
//         if (employeeData.branchId !== undefined && updatedEmployee.employeeId) {
//           try {
//             console.log(`Updating branch assignment for employee ${id} to branch ${employeeData.branchId}`);
//             const { default: branchService } = await import('./branchService');
            
//             // First, unassign from current branch if needed (we'd need to know old branchId)
//             // For simplicity, just assign to new branch (backend should handle moving)
//             await branchService.assignEmployeeToBranch(employeeData.branchId, id);
//             console.log("Branch assignment updated successfully");
//           } catch (assignError) {
//             console.error("Failed to update branch assignment:", assignError);
//           }
//         }
        
//         return updatedEmployee;
//       }
//       if (response.data?.employeeId) return response.data;
//       throw new Error(response.data?.message || 'Failed to update employee');
//     } catch (error: unknown) {
//       const err = error as { response?: { data?: { message?: string } }; message?: string };
//       console.error("Update employee error:", err);
//       throw new Error(err.response?.data?.message || err.message || 'Failed to update employee');
//     }
//   },

//   async deleteEmployee(id: number): Promise<void> {
//     try {
//       await api.delete(`/employees/${id}`);
//     } catch (error: unknown) {
//       const err = error as { response?: { data?: { message?: string } }; message?: string };
//       throw new Error(err.response?.data?.message || err.message || 'Failed to delete employee');
//     }
//   },

//   async searchEmployees(keyword: string): Promise<Employee[]> {
//     try {
//       const response = await api.get(`/employees/search?keyword=${encodeURIComponent(keyword)}`);
//       if (response.data?.success && response.data?.data) return response.data.data;
//       if (Array.isArray(response.data)) return response.data;
//       return [];
//     } catch {
//       return [];
//     }
//   },

//   async getEmployeesByBranch(branchId: number): Promise<Employee[]> {
//     try {
//       const response = await api.get(`/employees/branch/${branchId}`);
//       if (response.data?.success && response.data?.data) return response.data.data;
//       if (Array.isArray(response.data)) return response.data;
//       return [];
//     } catch {
//       return [];
//     }
//   },
// };

// export default employeeService;


// src/services/employeeService.ts
import api from './api';

export interface Employee {
  employeeId: number;
  firstName: string;
  lastName: string;
  middleName?: string;
  email: string;
  phoneNumber1?: string;
  phoneNumber2?: string;
  gender?: string;
  dateOfBirth?: string;
  department?: string;
  jobTitle?: string;
  startDate?: string;
  employmentType?: string;
  basicSalary?: number;
  allowances?: number;
  deductions?: number;
  nationalId?: string;
  employeeCode?: string;
  profilePicture?: string;
  cityOfResidence?: string;
  residentialAddress?: string;
  nextOfKinName?: string;
  nextOfKinRelationship?: string;
  nextOfKinPhone?: string;
  nextOfKinAddress?: string;
  status?: string;
  branchId?: number;
  branchName?: string;
  assignedVehicleId?: number;
  vehicleRegistrationNumber?: string;
}

export interface CreateEmployeeRequest {
  firstName: string;
  lastName: string;
  middleName?: string;
  email: string;
  phoneNumber1?: string;
  phoneNumber2?: string;
  gender?: string;
  dateOfBirth?: string;
  jobTitle?: string;
  department?: string;
  employmentType?: string;
  startDate?: string;
  basicSalary?: number;
  allowances?: number;
  deductions?: number;
  nationalId?: string;
  employeeCode?: string;
  profilePicture?: string;
  cityOfResidence?: string;
  residentialAddress?: string;
  nextOfKinName?: string;
  nextOfKinRelationship?: string;
  nextOfKinPhone?: string;
  nextOfKinAddress?: string;
  branchId?: number;
}

const employeeService = {
  async getAllEmployees(): Promise<Employee[]> {
    try {
      const response = await api.get('/employees');
      if (response.data?.success && Array.isArray(response.data?.data)) return response.data.data;
      if (Array.isArray(response.data)) return response.data;
      if (Array.isArray(response.data?.data)) return response.data.data;
      return [];
    } catch (error) {
      console.error('Failed to fetch employees:', error);
      throw error;
    }
  },

  async getEmployeeById(id: number): Promise<Employee> {
    try {
      const response = await api.get(`/employees/${id}`);
      if (response.data?.success && response.data?.data) return response.data.data;
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch employee ${id}:`, error);
      throw error;
    }
  },

  async getEmployeeCounts(): Promise<{ total: number; active: number; onLeave: number }> {
    try {
      const response = await api.get('/employees/count');
      if (response.data?.success) {
        return {
          total: response.data.total || 0,
          active: response.data.active || 0,
          onLeave: response.data.onLeave || 0,
        };
      }
      return { total: 0, active: 0, onLeave: 0 };
    } catch {
      return { total: 0, active: 0, onLeave: 0 };
    }
  },

  async createEmployee(employeeData: CreateEmployeeRequest): Promise<Employee> {
    try {
      // Prepare request body - only include fields that have values
      const requestBody: any = {};

      // Required fields
      requestBody.firstName = employeeData.firstName?.trim() || "";
      requestBody.lastName = employeeData.lastName?.trim() || "";
      requestBody.email = employeeData.email?.trim().toLowerCase() || "";
      requestBody.phoneNumber1 = employeeData.phoneNumber1?.trim() || "";

      // Optional fields - only add if they have values
      if (employeeData.middleName?.trim()) requestBody.middleName = employeeData.middleName.trim();
      if (employeeData.phoneNumber2?.trim()) requestBody.phoneNumber2 = employeeData.phoneNumber2.trim();
      if (employeeData.gender) requestBody.gender = employeeData.gender;
      if (employeeData.dateOfBirth) requestBody.dateOfBirth = employeeData.dateOfBirth;
      if (employeeData.jobTitle?.trim()) requestBody.jobTitle = employeeData.jobTitle.trim();
      if (employeeData.department?.trim()) requestBody.department = employeeData.department.trim();
      if (employeeData.employmentType) requestBody.employmentType = employeeData.employmentType;
      if (employeeData.startDate) requestBody.startDate = employeeData.startDate;
      if (employeeData.basicSalary && employeeData.basicSalary > 0) requestBody.basicSalary = Number(employeeData.basicSalary);
      if (employeeData.allowances && employeeData.allowances > 0) requestBody.allowances = Number(employeeData.allowances);
      if (employeeData.deductions && employeeData.deductions > 0) requestBody.deductions = Number(employeeData.deductions);
      if (employeeData.nationalId?.trim()) requestBody.nationalId = employeeData.nationalId.trim();
      if (employeeData.employeeCode?.trim()) requestBody.employeeCode = employeeData.employeeCode.trim();
      if (employeeData.profilePicture) requestBody.profilePicture = employeeData.profilePicture;
      if (employeeData.cityOfResidence?.trim()) requestBody.cityOfResidence = employeeData.cityOfResidence.trim();
      if (employeeData.residentialAddress?.trim()) requestBody.residentialAddress = employeeData.residentialAddress.trim();
      if (employeeData.nextOfKinName?.trim()) requestBody.nextOfKinName = employeeData.nextOfKinName.trim();
      if (employeeData.nextOfKinRelationship?.trim()) requestBody.nextOfKinRelationship = employeeData.nextOfKinRelationship.trim();
      if (employeeData.nextOfKinPhone?.trim()) requestBody.nextOfKinPhone = employeeData.nextOfKinPhone.trim();
      if (employeeData.branchId && employeeData.branchId > 0) requestBody.branchId = Number(employeeData.branchId);

      console.log("📤 Sending employee creation request:", JSON.stringify(requestBody, null, 2));
      
      const response = await api.post('/employees', requestBody);
      console.log("📥 Create employee response:", response.data);
      
      if (response.data?.success) {
        return response.data.data || response.data;
      }
      if (response.data?.employeeId) {
        return response.data;
      }
      
      throw new Error(response.data?.message || 'Failed to create employee');
    } catch (error: any) {
      console.error("❌ Create employee error:", error);
      
      let errorMessage = 'Failed to create employee';
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.errors) {
        const errors = error.response.data.errors;
        if (Array.isArray(errors)) {
          errorMessage = errors.map((e: any) => e.message || e).join(', ');
        } else if (typeof errors === 'object') {
          errorMessage = Object.values(errors).join(', ');
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      throw new Error(errorMessage);
    }
  },

  async updateEmployee(id: number, employeeData: Partial<Employee>): Promise<Employee> {
    try {
      console.log(`Updating employee ${id} with data:`, employeeData);
      const response = await api.put(`/employees/${id}`, employeeData);
      
      if (response.data?.success) {
        return response.data.data || response.data;
      }
      if (response.data?.employeeId) return response.data;
      throw new Error(response.data?.message || 'Failed to update employee');
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      console.error("Update employee error:", err);
      throw new Error(err.response?.data?.message || err.message || 'Failed to update employee');
    }
  },

  async deleteEmployee(id: number): Promise<void> {
    try {
      await api.delete(`/employees/${id}`);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      throw new Error(err.response?.data?.message || err.message || 'Failed to delete employee');
    }
  },

  async searchEmployees(keyword: string): Promise<Employee[]> {
    try {
      const response = await api.get(`/employees/search?keyword=${encodeURIComponent(keyword)}`);
      if (response.data?.success && response.data?.data) return response.data.data;
      if (Array.isArray(response.data)) return response.data;
      return [];
    } catch {
      return [];
    }
  },

  async getEmployeesByBranch(branchId: number): Promise<Employee[]> {
    try {
      const response = await api.get(`/employees/branch/${branchId}`);
      if (response.data?.success && response.data?.data) return response.data.data;
      if (Array.isArray(response.data)) return response.data;
      return [];
    } catch {
      return [];
    }
  },
};

export default employeeService;