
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
      // baseURL is already http://localhost:8080/api, so just /employees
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
      const response = await api.post('/employees', employeeData);
      if (response.data?.success) {
        return response.data.data || response.data;
      }
      if (response.data?.employeeId) return response.data;
      throw new Error(response.data?.message || 'Failed to create employee');
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      throw new Error(err.response?.data?.message || err.message || 'Failed to create employee');
    }
  },

  async updateEmployee(id: number, employeeData: Partial<Employee>): Promise<Employee> {
    try {
      const response = await api.put(`/employees/${id}`, employeeData);
      if (response.data?.success) {
        return response.data.data || response.data;
      }
      if (response.data?.employeeId) return response.data;
      throw new Error(response.data?.message || 'Failed to update employee');
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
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