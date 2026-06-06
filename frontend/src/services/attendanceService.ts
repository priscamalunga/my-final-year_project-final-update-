
// // src/services/attendanceService.ts
// import api from './api';

// export interface AttendanceRecord {
//   id?: number;
//   employeeId: number;
//   firstName: string;
//   lastName: string;
//   department?: string;
//   date: string;
//   timeArrival?: string;
//   endingTime?: string;
//   status: "Present" | "Late" | "Early Leave" | "Absent" | "Verification Failed";
//   faceMatchVerified: boolean;
//   locationVerified: boolean;
//   arrivalLatitude?: number;
//   arrivalLongitude?: number;
//   departureLatitude?: number;
//   departureLongitude?: number;
//   verificationConfidence?: number;
//   signatureData?: string;
// }

// export interface MarkArrivalRequest {
//   employeeId: number;
//   photoData: string;
//   latitude: number;
//   longitude: number;
// }

// export interface MarkDepartureRequest {
//   photoData: string;
//   latitude: number;
//   longitude: number;
//   signatureData?: string;
// }

// export interface TodayAttendanceResponse {
//   exists: boolean;
//   attendance?: AttendanceRecord;
// }

// const attendanceService = {
//   getAll: async (): Promise<AttendanceRecord[]> => {
//     try {
//       const { data } = await api.get<AttendanceRecord[]>('/attendance');
//       return Array.isArray(data) ? data : [];
//     } catch (error) {
//       console.error('Error fetching all attendance:', error);
//       return [];
//     }
//   },

//   getByDate: async (date: string): Promise<AttendanceRecord[]> => {
//     try {
//       const { data } = await api.get<any>(`/attendance/date/${date}`);
//       if (Array.isArray(data)) return data;
//       if (data?.data && Array.isArray(data.data)) return data.data;
//       return [];
//     } catch (error) {
//       console.error('Error fetching attendance by date:', error);
//       return [];
//     }
//   },

//   getByEmployee: async (employeeId: number): Promise<AttendanceRecord[]> => {
//     try {
//       const { data } = await api.get<any>(`/attendance/employee/${employeeId}`);
//       if (Array.isArray(data)) return data;
//       if (data?.data && Array.isArray(data.data)) return data.data;
//       return [];
//     } catch (error) {
//       console.error('Error fetching employee attendance:', error);
//       return [];
//     }
//   },

//   getByEmployeeId: async (employeeId: number): Promise<AttendanceRecord[]> => {
//     return attendanceService.getByEmployee(employeeId);
//   },

//   getByEmployeeAndDateRange: async (employeeId: number, startDate: string, endDate: string): Promise<AttendanceRecord[]> => {
//     try {
//       const { data } = await api.get<any>(`/attendance/employee/${employeeId}/range`, {
//         params: { start: startDate, end: endDate }
//       });
//       if (Array.isArray(data)) return data;
//       if (data?.data && Array.isArray(data.data)) return data.data;
//       return [];
//     } catch (error) {
//       console.error('Error fetching attendance by date range:', error);
//       return [];
//     }
//   },

//   getTodayAttendance: async (employeeId: number): Promise<TodayAttendanceResponse> => {
//     try {
//       const { data } = await api.get<any>(`/attendance/today/${employeeId}`);
//       return { exists: data?.exists || false, attendance: data?.attendance };
//     } catch (error) {
//       console.error("Error fetching today's attendance:", error);
//       return { exists: false };
//     }
//   },

//   markArrival: async (request: MarkArrivalRequest): Promise<{ attendance: AttendanceRecord; message: string }> => {
//     const { data } = await api.post<any>('/attendance/mark-arrival', request);
//     return { attendance: data.attendance, message: data.message || 'Arrival marked successfully' };
//   },

//   markDeparture: async (attendanceId: number, request: MarkDepartureRequest): Promise<{ attendance: AttendanceRecord; message: string }> => {
//     const { data } = await api.post<any>('/attendance/mark-departure', { attendanceId, ...request });
//     return { attendance: data.attendance, message: data.message || 'Departure marked successfully' };
//   },

//   getTodaySummary: async (): Promise<{ total: number; present: number; late: number; absent: number }> => {
//     try {
//       const { data } = await api.get<any>('/attendance/today/summary');
//       return data || { total: 0, present: 0, late: 0, absent: 0 };
//     } catch (error) {
//       return { total: 0, present: 0, late: 0, absent: 0 };
//     }
//   },

//   getStatistics: async (startDate: string, endDate: string): Promise<any> => {
//     try {
//       const { data } = await api.get('/attendance/statistics', {
//         params: { start: startDate, end: endDate }
//       });
//       return data;
//     } catch (error) {
//       return null;
//     }
//   },
// };

// export default attendanceService;


// src/services/attendanceService.ts
import api from './api';
import axios from 'axios';

export interface AttendanceRecord {
  id?: number;
  employeeId: number;
  firstName: string;
  lastName: string;
  department?: string;
  date: string;
  timeArrival?: string;
  endingTime?: string;
  status: "Present" | "Late" | "Early Leave" | "Absent" | "Verification Failed";
  faceMatchVerified: boolean;
  locationVerified: boolean;
  arrivalLatitude?: number;
  arrivalLongitude?: number;
  departureLatitude?: number;
  departureLongitude?: number;
  verificationConfidence?: number;
  signatureData?: string;
}

export interface MarkArrivalRequest {
  employeeId: number;
  photoData: string;
  latitude: number;
  longitude: number;
}

export interface MarkDepartureRequest {
  photoData: string;
  latitude: number;
  longitude: number;
  signatureData?: string;
}

export interface TodayAttendanceResponse {
  exists: boolean;
  attendance?: AttendanceRecord;
}

const attendanceService = {
  getAll: async (): Promise<AttendanceRecord[]> => {
    try {
      const { data } = await api.get<AttendanceRecord[]>('/attendance');
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error('Error fetching all attendance:', error);
      throw error; // Propagate error instead of returning empty array
    }
  },

  getByDate: async (date: string): Promise<AttendanceRecord[]> => {
    try {
      console.log(`Fetching attendance for date: ${date}`);
      const { data } = await api.get<any>(`/attendance/date/${date}`);
      
      // Handle different response formats
      let records: AttendanceRecord[] = [];
      if (Array.isArray(data)) {
        records = data;
      } else if (data?.data && Array.isArray(data.data)) {
        records = data.data;
      } else if (data?.records && Array.isArray(data.records)) {
        records = data.records;
      } else {
        console.warn('Unexpected response format:', data);
        records = [];
      }
      
      console.log(`Successfully fetched ${records.length} attendance records`);
      return records;
    } catch (error) {
      console.error('Error fetching attendance by date:', error);
      
      // Rethrow with better error message
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          throw new Error('Authentication required. Please login again.');
        } else if (error.response?.status === 403) {
          throw new Error('You do not have permission to view attendance records.');
        } else if (error.code === 'ERR_NETWORK') {
          throw new Error('Cannot connect to server. Please check if backend is running.');
        }
      }
      
      throw error;
    }
  },

  getByEmployee: async (employeeId: number): Promise<AttendanceRecord[]> => {
    try {
      const { data } = await api.get<any>(`/attendance/employee/${employeeId}`);
      if (Array.isArray(data)) return data;
      if (data?.data && Array.isArray(data.data)) return data.data;
      return [];
    } catch (error) {
      console.error('Error fetching employee attendance:', error);
      throw error;
    }
  },

  getByEmployeeId: async (employeeId: number): Promise<AttendanceRecord[]> => {
    return attendanceService.getByEmployee(employeeId);
  },

  getByEmployeeAndDateRange: async (employeeId: number, startDate: string, endDate: string): Promise<AttendanceRecord[]> => {
    try {
      const { data } = await api.get<any>(`/attendance/employee/${employeeId}/range`, {
        params: { start: startDate, end: endDate }
      });
      if (Array.isArray(data)) return data;
      if (data?.data && Array.isArray(data.data)) return data.data;
      return [];
    } catch (error) {
      console.error('Error fetching attendance by date range:', error);
      throw error;
    }
  },

  getTodayAttendance: async (employeeId: number): Promise<TodayAttendanceResponse> => {
    try {
      const { data } = await api.get<any>(`/attendance/today/${employeeId}`);
      return { exists: data?.exists || false, attendance: data?.attendance };
    } catch (error) {
      console.error("Error fetching today's attendance:", error);
      return { exists: false };
    }
  },

  markArrival: async (request: MarkArrivalRequest): Promise<{ attendance: AttendanceRecord; message: string }> => {
    try {
      const { data } = await api.post<any>('/attendance/mark-arrival', request);
      return { attendance: data.attendance, message: data.message || 'Arrival marked successfully' };
    } catch (error) {
      console.error('Error marking arrival:', error);
      throw error;
    }
  },

  markDeparture: async (attendanceId: number, request: MarkDepartureRequest): Promise<{ attendance: AttendanceRecord; message: string }> => {
    try {
      const { data } = await api.post<any>('/attendance/mark-departure', { attendanceId, ...request });
      return { attendance: data.attendance, message: data.message || 'Departure marked successfully' };
    } catch (error) {
      console.error('Error marking departure:', error);
      throw error;
    }
  },

  getTodaySummary: async (): Promise<{ total: number; present: number; late: number; absent: number }> => {
    try {
      const { data } = await api.get<any>('/attendance/today/summary');
      return data || { total: 0, present: 0, late: 0, absent: 0 };
    } catch (error) {
      console.error('Error fetching today summary:', error);
      return { total: 0, present: 0, late: 0, absent: 0 };
    }
  },

  getStatistics: async (startDate: string, endDate: string): Promise<any> => {
    try {
      const { data } = await api.get('/attendance/statistics', {
        params: { start: startDate, end: endDate }
      });
      return data;
    } catch (error) {
      console.error('Error fetching statistics:', error);
      return null;
    }
  },
};

export default attendanceService;