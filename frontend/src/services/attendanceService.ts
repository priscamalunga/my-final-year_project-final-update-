


// // src/services/attendanceService.ts
// import { fetchAPI } from './api';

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
// }

// export interface TodayAttendanceResponse {
//   exists: boolean;
//   attendance?: AttendanceRecord;
// }

// const attendanceService = {
//   // Get attendance by date
//   getByDate: (date: string): Promise<AttendanceRecord[]> =>
//     fetchAPI<AttendanceRecord[]>(`/attendance/date/${date}`),

//   // Get attendance by employee (matches backend: /attendance/employee/{id})
//   getByEmployee: (employeeId: number): Promise<AttendanceRecord[]> =>
//     fetchAPI<AttendanceRecord[]>(`/attendance/employee/${employeeId}`),

//   // Alias used in MyAttendance & MyReports
//   getByEmployeeId: (employeeId: number): Promise<AttendanceRecord[]> =>
//     fetchAPI<AttendanceRecord[]>(`/attendance/employee/${employeeId}`),

//   // Get attendance by employee and date range
//   getByEmployeeAndDateRange: (employeeId: number, startDate: string, endDate: string): Promise<AttendanceRecord[]> =>
//     fetchAPI<AttendanceRecord[]>(`/attendance/employee/${employeeId}/range?start=${startDate}&end=${endDate}`),

//   // Get today's attendance for a specific employee
//   getTodayAttendance: (employeeId: number): Promise<TodayAttendanceResponse> =>
//     fetchAPI<TodayAttendanceResponse>(`/attendance/today/${employeeId}`),

//   // Mark arrival (check-in) - backend: POST /attendance/mark-arrival
//   markArrival: (request: MarkArrivalRequest): Promise<{ attendance: AttendanceRecord; message: string }> =>
//     fetchAPI<{ attendance: AttendanceRecord; message: string }>('/attendance/mark-arrival', {
//       method: 'POST',
//       body: JSON.stringify(request),
//     }),

//   // Mark departure (check-out) - backend: POST /attendance/{id}/mark-departure
//   markDeparture: (attendanceId: number, request: MarkDepartureRequest): Promise<{ attendance: AttendanceRecord; message: string }> =>
//     fetchAPI<{ attendance: AttendanceRecord; message: string }>(`/attendance/${attendanceId}/mark-departure`, {
//       method: 'POST',
//       body: JSON.stringify(request),
//     }),

//   // Get today's attendance summary
//   getTodaySummary: (): Promise<{ total: number; present: number; late: number; absent: number }> =>
//     fetchAPI('/attendance/today/summary'),

//   // Get attendance statistics
//   getStatistics: (startDate: string, endDate: string): Promise<unknown> =>
//     fetchAPI(`/attendance/statistics?start=${startDate}&end=${endDate}`),
// };

// export default attendanceService;


// src/services/attendanceService.ts
import { fetchAPI } from './api';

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
}

export interface TodayAttendanceResponse {
  exists: boolean;
  attendance?: AttendanceRecord;
}

const attendanceService = {
  // ── NEW: Get ALL attendance records (used by HR HistoryTab) ───────────────
  getAll: (): Promise<AttendanceRecord[]> =>
    fetchAPI<AttendanceRecord[]>('/attendance'),

  // Get attendance by date
  getByDate: (date: string): Promise<AttendanceRecord[]> =>
    fetchAPI<AttendanceRecord[]>(`/attendance/date/${date}`),

  // Get attendance by employee (matches backend: /attendance/employee/{id})
  getByEmployee: (employeeId: number): Promise<AttendanceRecord[]> =>
    fetchAPI<AttendanceRecord[]>(`/attendance/employee/${employeeId}`),

  // Alias used in MyAttendance & MyReports
  getByEmployeeId: (employeeId: number): Promise<AttendanceRecord[]> =>
    fetchAPI<AttendanceRecord[]>(`/attendance/employee/${employeeId}`),

  // Get attendance by employee and date range
  getByEmployeeAndDateRange: (employeeId: number, startDate: string, endDate: string): Promise<AttendanceRecord[]> =>
    fetchAPI<AttendanceRecord[]>(`/attendance/employee/${employeeId}/range?start=${startDate}&end=${endDate}`),

  // Get today's attendance for a specific employee
  getTodayAttendance: (employeeId: number): Promise<TodayAttendanceResponse> =>
    fetchAPI<TodayAttendanceResponse>(`/attendance/today/${employeeId}`),

  // Mark arrival (check-in) - backend: POST /attendance/mark-arrival
  markArrival: (request: MarkArrivalRequest): Promise<{ attendance: AttendanceRecord; message: string }> =>
    fetchAPI<{ attendance: AttendanceRecord; message: string }>('/attendance/mark-arrival', {
      method: 'POST',
      body: JSON.stringify(request),
    }),

  // Mark departure (check-out) - backend: POST /attendance/{id}/mark-departure
  markDeparture: (attendanceId: number, request: MarkDepartureRequest): Promise<{ attendance: AttendanceRecord; message: string }> =>
    fetchAPI<{ attendance: AttendanceRecord; message: string }>(`/attendance/${attendanceId}/mark-departure`, {
      method: 'POST',
      body: JSON.stringify(request),
    }),

  // Get today's attendance summary
  getTodaySummary: (): Promise<{ total: number; present: number; late: number; absent: number }> =>
    fetchAPI('/attendance/today/summary'),

  // Get attendance statistics
  getStatistics: (startDate: string, endDate: string): Promise<unknown> =>
    fetchAPI(`/attendance/statistics?start=${startDate}&end=${endDate}`),
};

export default attendanceService;