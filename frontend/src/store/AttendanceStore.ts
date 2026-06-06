// // src/stores/AttendanceStore.ts
// import attendanceService from "@/services/attendanceService";

// export interface LiveAttendanceRecord {
//   id: number;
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

// export const WORK_SCHEDULE = {
//   CHECK_IN_OPEN:   { h: 0,  m: 0  },
//   WORK_START:      { h: 9,  m: 0  },
//   CHECK_IN_CLOSE:  { h: 23, m: 59 },
//   CHECK_OUT_OPEN:  { h: 0,  m: 0  },
//   WORK_END:        { h: 17, m: 0  },
//   CHECK_OUT_CLOSE: { h: 23, m: 59 },
// };

// // ── Internal state ────────────────────────────────────────────────────────────

// type Listener = (records: LiveAttendanceRecord[]) => void;
// const listeners = new Set<Listener>();
// let cachedRecords: LiveAttendanceRecord[] = [];
// let pollingTimer: ReturnType<typeof setInterval> | null = null;

// // ── Helpers ───────────────────────────────────────────────────────────────────

// async function fetchFromBackend(): Promise<LiveAttendanceRecord[]> {
//   try {
//     const today = new Date().toISOString().split("T")[0];
//     console.log(`[attendanceStore] Fetching attendance for date: ${today}`);
    
//     // ✅ Service already has the correct path
//     const records = await attendanceService.getByDate(today);
    
//     if (!Array.isArray(records)) {
//       console.warn("[attendanceStore] Received non-array response:", records);
//       return [];
//     }

//     return records.map(r => ({
//       id: r.id!,
//       employeeId: r.employeeId,
//       firstName: r.firstName,
//       lastName: r.lastName,
//       department: r.department,
//       date: r.date,
//       timeArrival: r.timeArrival?.substring(0, 5),
//       endingTime: r.endingTime?.substring(0, 5),
//       status: r.status as LiveAttendanceRecord["status"],
//       faceMatchVerified: r.faceMatchVerified ?? false,
//       locationVerified: r.locationVerified ?? false,
//       arrivalLatitude: r.arrivalLatitude,
//       arrivalLongitude: r.arrivalLongitude,
//       departureLatitude: r.departureLatitude,
//       departureLongitude: r.departureLongitude,
//       verificationConfidence: r.verificationConfidence,
//     }));
//   } catch (error) {
//     console.error("[attendanceStore] fetchFromBackend failed:", error);
//     // Return cached records instead of empty array to preserve UI state
//     return cachedRecords;
//   }
// }

// function notify() {
//   console.log("[attendanceStore] Notifying listeners with", cachedRecords.length, "records");
//   listeners.forEach(fn => fn(cachedRecords));
// }

// // ── Polling helpers ───────────────────────────────────────────────────────────

// const POLL_INTERVAL_MS = 10000;

// function startPolling() {
//   if (pollingTimer !== null) return;
//   pollingTimer = setInterval(async () => {
//     const fresh = await fetchFromBackend();
//     if (JSON.stringify(fresh) !== JSON.stringify(cachedRecords)) {
//       console.log("[attendanceStore] Data changed, updating...");
//       cachedRecords = fresh;
//       notify();
//     }
//   }, POLL_INTERVAL_MS);
// }

// function stopPolling() {
//   if (pollingTimer !== null) {
//     clearInterval(pollingTimer);
//     pollingTimer = null;
//   }
// }

// // ── Public functions ──────────────────────────────────────────────────────────

// export function getCheckInWindow(): { open: boolean; reason?: string; isLate: boolean } {
//   const now = new Date();
//   const currentHour = now.getHours();
//   const currentMinute = now.getMinutes();
  
//   // Check if within check-in window (0:00 to 23:59)
//   const isWithinWindow = true; // Always open for now
  
//   // Check if late (after 9:00 AM)
//   const isLate = (currentHour > 9) || (currentHour === 9 && currentMinute > 0);
  
//   return { 
//     open: isWithinWindow, 
//     isLate, 
//     reason: isLate ? "You are checking in late" : "Check-in available" 
//   };
// }

// export function getCheckOutWindow(): { open: boolean; reason?: string; isEarly: boolean } {
//   const now = new Date();
//   const currentHour = now.getHours();
//   const currentMinute = now.getMinutes();
  
//   // Check if within check-out window
//   const isWithinWindow = true; // Always open for now
  
//   // Check if early (before 5:00 PM)
//   const isEarly = (currentHour < 17) || (currentHour === 17 && currentMinute === 0);
  
//   return { 
//     open: isWithinWindow, 
//     isEarly,
//     reason: isEarly ? "You are checking out early" : "Check-out available" 
//   };
// }

// // ── Store ─────────────────────────────────────────────────────────────────────

// export const attendanceStore = {
//   subscribe(fn: Listener): () => void {
//     listeners.add(fn);
//     fn(cachedRecords);
//     startPolling();

//     return () => {
//       listeners.delete(fn);
//       if (listeners.size === 0) stopPolling();
//     };
//   },

//   async refresh(): Promise<void> {
//     console.log("[attendanceStore] Manual refresh requested");
//     cachedRecords = await fetchFromBackend();
//     notify();
//   },

//   getTodayRecords(): LiveAttendanceRecord[] {
//     const today = new Date().toISOString().split("T")[0];
//     return cachedRecords.filter(r => r.date === today);
//   },

//   getTodayRecord(employeeId: number): LiveAttendanceRecord | null {
//     const today = new Date().toISOString().split("T")[0];
//     return cachedRecords.find(r => r.date === today && r.employeeId === employeeId) ?? null;
//   },

//   getAllRecords(): LiveAttendanceRecord[] {
//     return cachedRecords;
//   },

//   async checkIn(
//     employee: { id: number; firstName: string; lastName: string; department?: string },
//     location: { latitude: number; longitude: number },
//     photoData: string,
//   ): Promise<LiveAttendanceRecord> {
//     await attendanceService.markArrival({
//       employeeId: employee.id,
//       photoData,
//       latitude: location.latitude,
//       longitude: location.longitude,
//     });

//     await this.refresh();

//     const record = this.getTodayRecord(employee.id);
//     if (!record) throw new Error("Failed to create attendance record");
//     return record;
//   },

//   async checkOut(
//     employeeId: number,
//     location: { latitude: number; longitude: number },
//     photoData: string,
//   ): Promise<LiveAttendanceRecord | null> {
//     const existing = this.getTodayRecord(employeeId);
//     if (!existing?.id) return null;

//     await attendanceService.markDeparture(existing.id, {
//       photoData,
//       latitude: location.latitude,
//       longitude: location.longitude,
//     });

//     await this.refresh();
//     return this.getTodayRecord(employeeId);
//   },
// };

// // Auto-refresh on module load with delay to handle backend not ready
// setTimeout(() => {
//   attendanceStore.refresh().catch(err => {
//     console.warn("[attendanceStore] Initial refresh failed - backend may be offline:", err.message);
//   });
// }, 2000);

// // Export default for easier importing
// export default attendanceStore;


// src/store/AttendanceStore.ts
import attendanceService, { AttendanceRecord } from '../services/attendanceService';

export interface LiveAttendanceRecord {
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

class AttendanceStore {
  private allRecords: LiveAttendanceRecord[] = [];
  private listeners: Set<(records: LiveAttendanceRecord[]) => void> = new Set();

  subscribe(callback: (records: LiveAttendanceRecord[]) => void) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notify() {
    this.listeners.forEach(listener => listener(this.allRecords));
  }

  getTodayRecords(): LiveAttendanceRecord[] {
    const today = new Date().toISOString().split('T')[0];
    return this.allRecords.filter(record => record.date === today);
  }

  getAllRecords(): LiveAttendanceRecord[] {
    return this.allRecords;
  }

  async refresh(date?: string) {
    console.log('[attendanceStore] Manual refresh requested');
    
    const token = localStorage.getItem('token');
    if (!token) {
      console.log('[attendanceStore] No authentication token found');
      this.allRecords = [];
      this.notify();
      return;
    }

    try {
      const targetDate = date || new Date().toISOString().split('T')[0];
      console.log(`[attendanceStore] Fetching attendance for date: ${targetDate}`);
      
      const fetchedRecords = await attendanceService.getByDate(targetDate);
      
      // Convert to LiveAttendanceRecord format
      this.allRecords = fetchedRecords.map(record => ({
        id: record.id,
        employeeId: record.employeeId,
        firstName: record.firstName,
        lastName: record.lastName,
        department: record.department,
        date: record.date,
        timeArrival: record.timeArrival,
        endingTime: record.endingTime,
        status: record.status,
        faceMatchVerified: record.faceMatchVerified,
        locationVerified: record.locationVerified,
        arrivalLatitude: record.arrivalLatitude,
        arrivalLongitude: record.arrivalLongitude,
        departureLatitude: record.departureLatitude,
        departureLongitude: record.departureLongitude,
        verificationConfidence: record.verificationConfidence,
        signatureData: record.signatureData,
      }));
      
      console.log(`[attendanceStore] Fetched ${this.allRecords.length} records`);
      this.notify();
    } catch (error: any) {
      console.error('[attendanceStore] Error refreshing attendance:', error);
      this.allRecords = [];
      this.notify();
      
      if (error.message?.includes('login') || error.response?.status === 401) {
        console.log('Session expired. Please login again.');
      }
    }
  }

  async markArrival(employeeId: number, photoData: string, latitude: number, longitude: number) {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Please login to mark attendance');
    }

    try {
      const result = await attendanceService.markArrival({
        employeeId,
        photoData,
        latitude,
        longitude
      });
      
      // Refresh records after marking arrival
      await this.refresh();
      return result;
    } catch (error) {
      console.error('Error marking arrival:', error);
      throw error;
    }
  }

  async markDeparture(attendanceId: number, photoData: string, latitude: number, longitude: number, signatureData?: string) {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Please login to mark departure');
    }

    try {
      const result = await attendanceService.markDeparture(attendanceId, {
        photoData,
        latitude,
        longitude,
        signatureData
      });
      
      // Refresh records after marking departure
      await this.refresh();
      return result;
    } catch (error) {
      console.error('Error marking departure:', error);
      throw error;
    }
  }
}

// Create and export a singleton instance
const attendanceStore = new AttendanceStore();
export { attendanceStore };
export default attendanceStore;