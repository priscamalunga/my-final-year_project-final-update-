
// src/services/leaveService.ts
import api from './api';

export interface LeaveRequest {
  leaveId: number;
  employeeName: string;
  employeeId: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedOn: string;
  approverName?: string;
  approverComments?: string;
  attachmentPath?: string;
  remunerationDuringLeave: boolean;
}

export interface CreateLeaveDTO {
  employeeId: string;
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  remunerationDuringLeave: boolean;
}

class LeaveService {
  private baseUrl = '/leaves';

  async getAllLeaves(): Promise<LeaveRequest[]> {
    try {
      const response = await api.get(this.baseUrl);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error: unknown) {
      const err = error as { message?: string };
      console.error('Error fetching all leaves:', err.message);
      throw error;
    }
  }

  async getPendingLeaves(): Promise<LeaveRequest[]> {
    try {
      const response = await api.get(`${this.baseUrl}/pending`);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error: unknown) {
      const err = error as { message?: string };
      console.error('Error fetching pending leaves:', err.message);
      throw error;
    }
  }

  async getLeaveById(id: number): Promise<LeaveRequest> {
    try {
      const response = await api.get(`${this.baseUrl}/${id}`);
      return response.data;
    } catch (error: unknown) {
      const err = error as { message?: string };
      console.error('Error fetching leave by id:', err.message);
      throw error;
    }
  }

  async createLeave(leave: CreateLeaveDTO): Promise<LeaveRequest> {
    try {
      const response = await api.post(this.baseUrl, leave);
      return response.data;
    } catch (error: unknown) {
      const err = error as { message?: string };
      console.error('Error creating leave:', err.message);
      throw error;
    }
  }

  async approveLeave(id: number, comments?: string): Promise<LeaveRequest> {
    try {
      const response = await api.put(`${this.baseUrl}/${id}/approve`, null, {
        params: {
          approver: 'HR Manager',
          comments: comments || ''
        }
      });
      return response.data;
    } catch (error: unknown) {
      const err = error as { message?: string };
      console.error('Error approving leave:', err.message);
      throw error;
    }
  }

  async rejectLeave(id: number, comments?: string): Promise<LeaveRequest> {
    try {
      const response = await api.put(`${this.baseUrl}/${id}/reject`, null, {
        params: {
          approver: 'HR Manager',
          comments: comments || ''
        }
      });
      return response.data;
    } catch (error: unknown) {
      const err = error as { message?: string };
      console.error('Error rejecting leave:', err.message);
      throw error;
    }
  }

  async deleteLeave(id: number): Promise<void> {
    try {
      await api.delete(`${this.baseUrl}/${id}`);
    } catch (error: unknown) {
      const err = error as { message?: string };
      console.error('Error deleting leave:', err.message);
      throw error;
    }
  }
}

export default new LeaveService();